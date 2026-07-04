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
using PKS.PhieuKhams.Dto;
using PKS.Entities;
using PKS.Entities.Views;
using System;

namespace PKS.PhieuKhams
{
    [AbpAuthorize]
    public class PhieuKhamAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<PhieuKham> _phieuKhamRepository;
        private readonly IRepository<ViewPhieuKhamDayDu> _viewPhieuKhamDayDuRepository;
        private readonly IRepository<PhieuKhamDichVu> _phieuKhamDichVuRepository;
        private readonly IRepository<LichHen> _lichHenRepository;
        private readonly IRepository<ThanhToan> _thanhToanRepository;

        public PhieuKhamAppService(
            IRepository<PhieuKham> phieuKhamRepository,
            IRepository<ViewPhieuKhamDayDu> viewPhieuKhamDayDuRepository,
            IRepository<PhieuKhamDichVu> phieuKhamDichVuRepository,
            IRepository<LichHen> lichHenRepository,
            IRepository<ThanhToan> thanhToanRepository)
        {
            _phieuKhamRepository = phieuKhamRepository;
            _viewPhieuKhamDayDuRepository = viewPhieuKhamDayDuRepository;
            _phieuKhamDichVuRepository = phieuKhamDichVuRepository;
            _lichHenRepository = lichHenRepository;
            _thanhToanRepository = thanhToanRepository;
        }

        public PagedResultTotalDto<ViewPhieuKhamDayDu> GetAll(InputGetAllDto input)
        {
            // Truy vấn qua View
            var tasks = _viewPhieuKhamDayDuRepository.GetAll();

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
                            case "lichhenid":
                                if (int.TryParse(filter.Value.ToString(), out int lhId))
                                    tasks = tasks.Where(d => d.LichHenId == lhId);
                                break;
                        }
                }
            }

            tasks = tasks.OrderByDescending(d => d.NgayKham);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = tasks.ToList();
            return new PagedResultTotalDto<ViewPhieuKhamDayDu>(totalCount, list);
        }

        public async Task Create(CreatePhieuKhamInput input)
        {
            // Các lệnh Ghi dùng Table
            var lichHen = await _lichHenRepository.FirstOrDefaultAsync(l => l.LichHenId == input.LichHenId);
            if (lichHen == null) throw new UserFriendlyException("Lỗi", "Không tìm thấy lịch hẹn");
            if (lichHen.TTBS == "TT_A") throw new UserFriendlyException("Lỗi", "Lịch hẹn này đã hoàn thành khám");

            var phieuKham = new PhieuKham
            {
                LichHenId = input.LichHenId,
                ChanDoan = input.ChanDoan,
                TrieuChung = input.TrieuChung,
                LoiDanDo = input.LoiDanDo,
                NgayTaiKham = input.NgayTaiKham
            };

            var phieuKhamId = await _phieuKhamRepository.InsertAndGetIdAsync(phieuKham);

            decimal tongTien = 0;
            if (input.DichVus != null)
            {
                foreach (var item in input.DichVus)
                {
                    var pkdv = new PhieuKhamDichVu
                    {
                        PhieuKhamId = phieuKhamId,
                        DichVuId = item.DichVuId,
                        SoLuong = item.SoLuong,
                        DonGiaTaiThoiDiem = item.DonGia,
                        GhiChu = item.GhiChu
                    };
                    await _phieuKhamDichVuRepository.InsertAsync(pkdv);
                    tongTien += item.SoLuong * item.DonGia;
                }
            }

            lichHen.TTBS = "TT_A";
            lichHen.TTTT = "TT_P";
            await _lichHenRepository.UpdateAsync(lichHen);

            // Tự động tạo lịch hẹn mới nếu có ngày tái khám
            if (input.NgayTaiKham.HasValue)
            {
                var newLichHen = new LichHen
                {
                    KhachHangId = lichHen.KhachHangId,
                    NgayHen = input.NgayTaiKham.Value,
                    GioHen = new TimeSpan(8, 0, 0), // Mặc định 8h sáng
                    LyDoKham = "Tái khám theo chỉ định",
                    TTPL = "TT_P",
                    TTNH = "TT_P" // Trạng thái chờ nhắc hẹn
                };
                await _lichHenRepository.InsertAsync(newLichHen);
            }

            var thanhToan = new ThanhToan
            {
                LichHenId = input.LichHenId,
                TongTien = tongTien,
                TrangThai = "TT_P"
            };
            await _thanhToanRepository.InsertAsync(thanhToan);
            
            CurrentUnitOfWork.SaveChanges();
        }
    }
}
