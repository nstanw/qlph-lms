using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Abp.Application.Services;
using Abp.Authorization;
using Abp.Domain.Repositories;
using Abp.UI;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using PKS.DTO;
using PKS.LichHens.Dto;
using PKS.Entities;
using PKS.Entities.Views;

namespace PKS.LichHens
{
    [AbpAuthorize]
    public class LichHenAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<LichHen> _lichHenRepository;
        private readonly IRepository<ViewLichHenTrongNgay> _viewLichHenTrongNgayRepository;

        public LichHenAppService(
            IRepository<LichHen> lichHenRepository,
            IRepository<ViewLichHenTrongNgay> viewLichHenTrongNgayRepository)
        {
            _lichHenRepository = lichHenRepository;
            _viewLichHenTrongNgayRepository = viewLichHenTrongNgayRepository;
        }

        public PagedResultTotalDto<ViewLichHenTrongNgay> GetAll(InputGetAllDto input)
        {
            // Truy vấn qua View
            var tasks = _viewLichHenTrongNgayRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                tasks = tasks.Where(d => d.HoTen.Contains(input.q)
                    || d.SoDienThoai.Contains(input.q)
                    || d.LyDoKham.Contains(input.q)
                );
            }

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    var eq = filter.Operator;
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "ngayhen":
                                if (DateTime.TryParse(filter.Value.ToString(), out DateTime ngayHen))
                                    tasks = eq == "neq"
                                        ? tasks.Where(d => d.NgayHen != ngayHen)
                                        : tasks.Where(d => d.NgayHen == ngayHen);
                                break;
                            case "ttpl":
                                var ttpl = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.TTPL != ttpl)
                                    : tasks.Where(d => d.TTPL == ttpl);
                                break;
                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.NgayHen).ThenBy(d => d.GioHen);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = tasks.ToList();
            return new PagedResultTotalDto<ViewLichHenTrongNgay>(totalCount, list);
        }

        public async Task Create(CreateLichHenInput input)
        {
            // Các lệnh Ghi dùng Table
            var checkDangThucHien = await _lichHenRepository.FirstOrDefaultAsync(e => e.KhachHangId == input.KhachHangId
                && (e.TTPL == "TT_P" || (e.TTPL == "TT_A" && e.TTTT != "TT_A" && e.TTPL != "TT_R")));
            
            if (checkDangThucHien != null)
            {
                throw new UserFriendlyException("Đang có đơn thực hiện", "Khách hàng này đang có lịch hẹn chưa hoàn thành. Ngày: " + checkDangThucHien.NgayHen.ToShortDateString());
            }

            var lichHen = ObjectMapper.Map<LichHen>(input);
            lichHen.TTPL = "TT_P";
            await _lichHenRepository.InsertAsync(lichHen);
        }

        public async Task CheckIn(int lichHenId)
        {
            var lichHen = await _lichHenRepository.FirstOrDefaultAsync(l => l.LichHenId == lichHenId);
            if (lichHen == null) throw new UserFriendlyException("Lỗi", "Không tìm thấy lịch hẹn");

            lichHen.TTPL = "TT_A";
            lichHen.TTLT = "TT_P";
            await _lichHenRepository.UpdateAsync(lichHen);
        }

        public async Task Cancel(int lichHenId)
        {
            var lichHen = await _lichHenRepository.FirstOrDefaultAsync(l => l.LichHenId == lichHenId);
            if (lichHen == null) throw new UserFriendlyException("Lỗi", "Không tìm thấy lịch hẹn");

            lichHen.TTPL = "TT_R";
            await _lichHenRepository.UpdateAsync(lichHen);
        }

        public async Task UpdateNhacHen(UpdateNhacHenInput input)
        {
            var lichHen = await _lichHenRepository.FirstOrDefaultAsync(l => l.LichHenId == input.LichHenId);
            if (lichHen == null) throw new UserFriendlyException("Lỗi", "Không tìm thấy lịch hẹn");

            lichHen.TTNH = input.TTNH;
            lichHen.GhiChuNhacHen = input.GhiChuNhacHen;

            // Nếu trạng thái nhắc hẹn là khách báo hủy, thì hủy luôn lịch hẹn
            if (input.TTNH == "TT_R")
            {
                lichHen.TTPL = "TT_R";
            }

            await _lichHenRepository.UpdateAsync(lichHen);
        }
    }
}
