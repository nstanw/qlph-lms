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
using PKS.KhachHangs.Dto;
using PKS.Entities;
using PKS.Entities.Views;

namespace PKS.KhachHangs
{
    [AbpAuthorize]
    public class KhachHangAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<KhachHang> _khachHangRepository;
        private readonly IRepository<ViewKhachHang> _viewKhachHangRepository;

        public KhachHangAppService(
            IRepository<KhachHang> khachHangRepository,
            IRepository<ViewKhachHang> viewKhachHangRepository)
        {
            _khachHangRepository = khachHangRepository;
            _viewKhachHangRepository = viewKhachHangRepository;
        }

        public PagedResultTotalDto<ViewKhachHang> GetAll(InputGetAllDto input)
        {
            var tasks = _viewKhachHangRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                tasks = tasks.Where(d => d.HoTen.Contains(input.q)
                    || d.SoDienThoai.Contains(input.q)
                    || d.DiaChi.Contains(input.q)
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
                            case "q":
                                var keyword = filter.Value.ToString();
                                tasks = tasks.Where(d => d.HoTen.Contains(keyword) || d.SoDienThoai.Contains(keyword));
                                break;
                            case "sodienthoai":
                                var sdt = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => !d.SoDienThoai.Contains(sdt))
                                    : tasks.Where(d => d.SoDienThoai.Contains(sdt));
                                break;
                            case "gioitinh":
                                var gt = filter.Value.ToString();
                                tasks = tasks.Where(d => d.GioiTinh == gt);
                                break;

                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.CreationTime);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = tasks.ToList();
            return new PagedResultTotalDto<ViewKhachHang>(totalCount, list);
        }

        public KhachHang Get(int khachHangId)
        {
            // Lấy thông tin chi tiết có thể dùng Table hoặc View, nhưng mẫu thường dùng bảng cho các hàm Get chi tiết
            return _khachHangRepository.FirstOrDefault(d => d.KhachHangId == khachHangId);
        }

        public async Task<KhachHangDto> CreateKhachHang(CreateKhachHangInput input)
        {
            // Các lệnh Ghi (Create) bắt buộc dùng Table Repository
            var checkKh = await _khachHangRepository.FirstOrDefaultAsync(k => k.SoDienThoai == input.SoDienThoai);
            if (checkKh != null)
            {
                throw new UserFriendlyException("Lỗi", "Số điện thoại đã tồn tại trong hệ thống: " + checkKh.HoTen);
            }

            var khachHang = ObjectMapper.Map<KhachHang>(input);
            await _khachHangRepository.InsertAsync(khachHang);
            await CurrentUnitOfWork.SaveChangesAsync();
            
            return ObjectMapper.Map<KhachHangDto>(khachHang);
        }

        public async Task UpdateKhachHang(KhachHangDto input)
        {
            // Các lệnh Sửa bắt buộc dùng Table Repository
            var khachHang = await _khachHangRepository.FirstOrDefaultAsync(k => k.KhachHangId == input.KhachHangId);
            if (khachHang == null)
            {
                throw new UserFriendlyException("Lỗi", "Không tìm thấy khách hàng");
            }

            ObjectMapper.Map(input, khachHang);
            await _khachHangRepository.UpdateAsync(khachHang);
        }

        public async Task<KhachHangDto> GetByPhone(string phone)
        {
            var khachHang = await _khachHangRepository.FirstOrDefaultAsync(k => k.SoDienThoai == phone);
            return ObjectMapper.Map<KhachHangDto>(khachHang);
        }
    }
}
