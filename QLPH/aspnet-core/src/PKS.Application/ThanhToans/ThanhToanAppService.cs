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
using PKS.ThanhToans.Dto;
using PKS.Entities;
using PKS.Entities.Views;

namespace PKS.ThanhToans
{
    [AbpAuthorize]
    public class ThanhToanAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<ThanhToan> _thanhToanRepository;
        private readonly IRepository<ViewThanhToan> _viewThanhToanRepository;
        private readonly IRepository<LichHen> _lichHenRepository;

        public ThanhToanAppService(
            IRepository<ThanhToan> thanhToanRepository,
            IRepository<ViewThanhToan> viewThanhToanRepository,
            IRepository<LichHen> lichHenRepository)
        {
            _thanhToanRepository = thanhToanRepository;
            _viewThanhToanRepository = viewThanhToanRepository;
            _lichHenRepository = lichHenRepository;
        }

        public PagedResultTotalDto<ViewThanhToan> GetAll(InputGetAllDto input)
        {
            // Truy vấn qua View
            var tasks = _viewThanhToanRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                tasks = tasks.Where(d => d.HoTen.Contains(input.q) || d.SoDienThoai.Contains(input.q));
            }

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "trangthai":
                                var tt = filter.Value.ToString();
                                tasks = tasks.Where(d => d.TrangThai == tt);
                                break;
                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.ThanhToanId);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = tasks.ToList();
            return new PagedResultTotalDto<ViewThanhToan>(totalCount, list);
        }

        public async Task ProcessThanhToan(ProcessThanhToanInput input)
        {
            // Các lệnh Ghi dùng Table
            var thanhToan = await _thanhToanRepository.FirstOrDefaultAsync(t => t.ThanhToanId == input.ThanhToanId);
            if (thanhToan == null) throw new UserFriendlyException("Lỗi", "Không tìm thấy thông tin thanh toán");
            if (thanhToan.TrangThai == "TT_A") throw new UserFriendlyException("Lỗi", "Hóa đơn này đã được thanh toán trước đó");

            thanhToan.TrangThai = "TT_A";
            thanhToan.NgayThanhToan = DateTime.Now;
            await _thanhToanRepository.UpdateAsync(thanhToan);

            var lichHen = await _lichHenRepository.FirstOrDefaultAsync(l => l.LichHenId == thanhToan.LichHenId);
            if (lichHen != null)
            {
                lichHen.TTTT = "TT_A";
                await _lichHenRepository.UpdateAsync(lichHen);
            }
            
            CurrentUnitOfWork.SaveChanges();
        }
    }
}
