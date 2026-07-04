using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Abp.Application.Services;
using Abp.Authorization;
using Abp.Domain.Repositories;
using Abp.Runtime.Session;
using Abp.UI;
using Microsoft.EntityFrameworkCore;
using PKS.Entities.QLPH;
using PKS.QLPH.Dto;

namespace PKS.QLPH
{
    [AbpAuthorize]
    public class QLPHAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<PhuHuynh> _phuHuynhRepository;
        private readonly IRepository<HocSinh> _hocSinhRepository;
        private readonly IRepository<PhuHuynhHocSinh> _phuHuynhHocSinhRepository;
        private readonly IRepository<ThoiKhoaBieu> _thoiKhoaBieuRepository;
        private readonly IRepository<BaiTapTruong> _baiTapTruongRepository;
        private readonly IRepository<DiemSo> _diemSoRepository;
        private readonly IRepository<VideoBaiGiang> _videoRepository;
        private readonly IRepository<BaiTapDayThem> _baiTapDayThemRepository;
        private readonly IRepository<DinhHuongCaNhan> _dinhHuongRepository;
        private readonly IRepository<DanhGiaPhatTrien> _danhGiaRepository;

        public QLPHAppService(
            IRepository<PhuHuynh> phuHuynhRepository,
            IRepository<HocSinh> hocSinhRepository,
            IRepository<PhuHuynhHocSinh> phuHuynhHocSinhRepository,
            IRepository<ThoiKhoaBieu> thoiKhoaBieuRepository,
            IRepository<BaiTapTruong> baiTapTruongRepository,
            IRepository<DiemSo> diemSoRepository,
            IRepository<VideoBaiGiang> videoRepository,
            IRepository<BaiTapDayThem> baiTapDayThemRepository,
            IRepository<DinhHuongCaNhan> dinhHuongRepository,
            IRepository<DanhGiaPhatTrien> danhGiaRepository)
        {
            _phuHuynhRepository = phuHuynhRepository;
            _hocSinhRepository = hocSinhRepository;
            _phuHuynhHocSinhRepository = phuHuynhHocSinhRepository;
            _thoiKhoaBieuRepository = thoiKhoaBieuRepository;
            _baiTapTruongRepository = baiTapTruongRepository;
            _diemSoRepository = diemSoRepository;
            _videoRepository = videoRepository;
            _baiTapDayThemRepository = baiTapDayThemRepository;
            _dinhHuongRepository = dinhHuongRepository;
            _danhGiaRepository = danhGiaRepository;
        }

        #region Helper Methods (Security Checks)

        private async Task<PhuHuynh> GetCurrentPhuHuynhAsync()
        {
            var userId = AbpSession.GetUserId();
            var phuHuynh = await _phuHuynhRepository.FirstOrDefaultAsync(p => p.UserId == userId);
            if (phuHuynh == null)
            {
                throw new UserFriendlyException("Lỗi truy cập", "Tài khoản của bạn không được liên kết với hồ sơ phụ huynh nào.");
            }
            return phuHuynh;
        }

        private async Task CheckHocSinhPermissionAsync(int hocSinhId)
        {
            var phuHuynh = await GetCurrentPhuHuynhAsync();
            var isLinked = await _phuHuynhHocSinhRepository.GetAll()
                .AnyAsync(ph => ph.PhuHuynhId == phuHuynh.PhuHuynhId && ph.HocSinhId == hocSinhId);

            if (!isLinked)
            {
                throw new UserFriendlyException("Lỗi bảo mật", "Bạn không có quyền truy cập thông tin của học sinh này.");
            }
        }

        #endregion

        #region Parent Portal APIs

        public async Task<PhuHuynhDto> GetPhuHuynhInfo()
        {
            var phuHuynh = await GetCurrentPhuHuynhAsync();
            return ObjectMapper.Map<PhuHuynhDto>(phuHuynh);
        }

        public async Task<List<HocSinhDto>> GetHocSinhsOfPhuHuynh()
        {
            var phuHuynh = await GetCurrentPhuHuynhAsync();
            var hocSinhIds = await _phuHuynhHocSinhRepository.GetAll()
                .Where(ph => ph.PhuHuynhId == phuHuynh.PhuHuynhId)
                .Select(ph => ph.HocSinhId)
                .ToListAsync();

            var hocSinhs = await _hocSinhRepository.GetAll()
                .Where(h => hocSinhIds.Contains(h.HocSinhId))
                .ToListAsync();

            return ObjectMapper.Map<List<HocSinhDto>>(hocSinhs);
        }

        public async Task<DashboardSummaryDto> GetDashboardSummary(int hocSinhId)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var today = DateTime.Today;
            // Thu trong DB: 2 (Thứ 2) -> 6 (Thứ 6)
            int dayOfWeek = (int)today.DayOfWeek + 1; // 1 (Sunday) -> 7 (Saturday)
            int dbThu = dayOfWeek;
            if (dbThu < 2 || dbThu > 6) dbThu = 2; // Default Monday if weekend

            // 1. Số tiết học hôm nay
            var countLessonsToday = await _thoiKhoaBieuRepository.CountAsync(t => t.HocSinhId == hocSinhId && t.Thu == dbThu);

            // 2. Bài tập trường chưa nộp (TrangThai = 0 hoặc 1)
            var countHomeworkPending = await _baiTapTruongRepository.CountAsync(b => b.HocSinhId == hocSinhId && b.TrangThai != 2);

            // 3. Đếm lịch kiểm tra sắp tới (trong vòng 7 ngày tới)
            var countUpcomingTests = await _baiTapTruongRepository.CountAsync(b => b.HocSinhId == hocSinhId && b.HanNop >= today && b.HanNop <= today.AddDays(7) && b.MonHoc.Contains("Kiểm tra"));

            // 4. Điểm trung bình môn mới nhất (lấy trung bình các điểm số)
            var latestGrades = await _diemSoRepository.GetAll()
                .Where(d => d.HocSinhId == hocSinhId)
                .OrderByDescending(d => d.NgayNhap)
                .Take(5)
                .ToListAsync();
            decimal? averageGrade = latestGrades.Any() ? latestGrades.Average(g => g.Diem) : (decimal?)null;

            // 5. Kiểm tra cảnh báo điểm giảm liên tiếp
            bool hasWarning = await _diemSoRepository.GetAll()
                .Where(d => d.HocSinhId == hocSinhId && d.XuHuong == 0) // 0: Giảm
                .AnyAsync();

            // 6. Nhắc lịch kiểm tra trước 7 ngày, 3 ngày, 1 ngày
            var upcomingItems = await _baiTapTruongRepository.GetAll()
                .Where(b => b.HocSinhId == hocSinhId && b.HanNop >= today)
                .ToListAsync();

            var notifications = new List<string>();
            foreach (var item in upcomingItems)
            {
                var daysRemaining = (item.HanNop.Date - today.Date).Days;
                if (daysRemaining == 7 || daysRemaining == 3 || daysRemaining == 1)
                {
                    notifications.Add($"Nhắc nhở: Con có lịch nộp bài/kiểm tra môn {item.MonHoc} sau {daysRemaining} ngày nữa (Hạn nộp: {item.HanNop:dd/MM/yyyy}).");
                }
            }

            return new DashboardSummaryDto
            {
                ThoiKhoaBieuHomNay = countLessonsToday,
                BaiTapCanNop = countHomeworkPending,
                KiemTraSapToi = countUpcomingTests,
                DiemTrungBinhMoi = averageGrade,
                CoCanhBaoDiemGiam = hasWarning,
                ThongBaoNhacLich = notifications
            };
        }

        public async Task<List<ThoiKhoaBieuDto>> GetThoiKhoaBieu(int hocSinhId)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var list = await _thoiKhoaBieuRepository.GetAll()
                .Where(t => t.HocSinhId == hocSinhId)
                .OrderBy(t => t.Thu)
                .ThenBy(t => t.Tiet)
                .ToListAsync();

            return ObjectMapper.Map<List<ThoiKhoaBieuDto>>(list);
        }

        public async Task<List<BaiTapTruongDto>> GetBaiTapTruongs(int hocSinhId, int? trangThai)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var query = _baiTapTruongRepository.GetAll()
                .Where(b => b.HocSinhId == hocSinhId);

            if (trangThai.HasValue)
            {
                query = query.Where(b => b.TrangThai == trangThai.Value);
            }

            var list = await query.OrderBy(b => b.HanNop).ToListAsync();
            return ObjectMapper.Map<List<BaiTapTruongDto>>(list);
        }

        public async Task UpdateTrangThaiBaiTapTruong(UpdateTrangThaiInput input)
        {
            var baiTap = await _baiTapTruongRepository.FirstOrDefaultAsync(b => b.BaiTapTruongId == input.Id);
            if (baiTap == null)
            {
                throw new UserFriendlyException("Lỗi", "Không tìm thấy bài tập");
            }

            await CheckHocSinhPermissionAsync(baiTap.HocSinhId);

            baiTap.TrangThai = input.TrangThai;
            if (!string.IsNullOrEmpty(input.FilePath))
            {
                baiTap.FileDinhKem = input.FilePath;
            }

            await _baiTapTruongRepository.UpdateAsync(baiTap);
        }

        public async Task<List<DiemSoDto>> GetDiemSos(int hocSinhId)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var list = await _diemSoRepository.GetAll()
                .Where(d => d.HocSinhId == hocSinhId)
                .OrderByDescending(d => d.NgayNhap)
                .ToListAsync();

            return ObjectMapper.Map<List<DiemSoDto>>(list);
        }

        public async Task<List<VideoDto>> GetVideos(int hocSinhId)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var list = await _videoRepository.GetAll()
                .Where(v => v.HocSinhId == hocSinhId)
                .OrderByDescending(v => v.NgayHoc)
                .ToListAsync();

            return ObjectMapper.Map<List<VideoDto>>(list);
        }

        public async Task<List<BaiTapDayThemDto>> GetBaiTapDayThems(int hocSinhId)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var list = await _baiTapDayThemRepository.GetAll()
                .Where(b => b.HocSinhId == hocSinhId)
                .OrderBy(b => b.HanNop)
                .ToListAsync();

            return ObjectMapper.Map<List<BaiTapDayThemDto>>(list);
        }

        public async Task NopBaiTapDayThem(NopBaiInput input)
        {
            var baiTap = await _baiTapDayThemRepository.FirstOrDefaultAsync(b => b.BaiTapDayThemId == input.Id);
            if (baiTap == null)
            {
                throw new UserFriendlyException("Lỗi", "Không tìm thấy bài tập");
            }

            await CheckHocSinhPermissionAsync(baiTap.HocSinhId);

            baiTap.FileNopBai = input.FilePath;
            baiTap.TrangThai = 1; // 1: Đã nộp

            await _baiTapDayThemRepository.UpdateAsync(baiTap);
        }

        public async Task<DinhHuongDto> GetDinhHuongCaNhan(int hocSinhId, string thang)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var item = await _dinhHuongRepository.FirstOrDefaultAsync(d => d.HocSinhId == hocSinhId && d.Thang == thang);
            return ObjectMapper.Map<DinhHuongDto>(item);
        }

        public async Task<DanhGiaDto> GetDanhGiaPhatTrien(int hocSinhId, string thang)
        {
            await CheckHocSinhPermissionAsync(hocSinhId);

            var item = await _danhGiaRepository.FirstOrDefaultAsync(d => d.HocSinhId == hocSinhId && d.Thang == thang);
            return ObjectMapper.Map<DanhGiaDto>(item);
        }

        #endregion
    }
}
