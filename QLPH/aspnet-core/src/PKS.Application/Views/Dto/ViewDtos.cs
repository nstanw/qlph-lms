using System;
using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities.Views;

namespace PKS.Views.Dto
{
    [AutoMapFrom(typeof(ViewLichHenTrongNgay))]
    public class ViewLichHenTrongNgayDto : EntityDto<int>
    {
        public int LichHenId { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string LyDoKham { get; set; }
        public string TTPL { get; set; }
        public string TTLT { get; set; }
        public string TTBS { get; set; }
        public string TTTT { get; set; }
        public string GhiChu { get; set; }
        public int KhachHangId { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public DateTime? NgaySinh { get; set; }
        public string GioiTinh { get; set; }
        public int? Tuoi { get; set; }
        public int SoLanKhamTruoc { get; set; }
        public string TrangThaiLabel { get; set; }
        public int BuocHienTai { get; set; }
        public string TTNH { get; set; }
        public string GhiChuNhacHen { get; set; }
    }

    [AutoMapFrom(typeof(ViewHangCho))]
    public class ViewHangChoDto : EntityDto<int>
    {
        public int LichHenId { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string TTPL { get; set; }
        public string TTLT { get; set; }
        public string TTBS { get; set; }
        public string TTTT { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public int? Tuoi { get; set; }
        public string LyDoKham { get; set; }
        public string CotHangCho { get; set; }
        public int? ThoiGianChoPhut { get; set; }
    }

    [AutoMapFrom(typeof(ViewPhieuKhamDayDu))]
    public class ViewPhieuKhamDayDuDto : EntityDto<int>
    {
        public int PhieuKhamId { get; set; }
        public int LichHenId { get; set; }
        public string ChanDoan { get; set; }
        public string TrieuChung { get; set; }
        public string LoiDanDo { get; set; }
        public DateTime? NgayTaiKham { get; set; }
        public DateTime? NgayKham { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string LyDoKham { get; set; }
        public string TTBS { get; set; }
        public int KhachHangId { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public DateTime? NgaySinh { get; set; }
        public string GioiTinh { get; set; }
        public int? Tuoi { get; set; }
        public int? HuyetApTamThu { get; set; }
        public int? HuyetApTamTruong { get; set; }
        public decimal? CanNang { get; set; }
        public decimal? ChieuCao { get; set; }
        public decimal? NhietDo { get; set; }
        public int? NhipTim { get; set; }
        public DateTime? NgayKinhCuoi { get; set; }
        public decimal TongTienDichVu { get; set; }
    }

    [AutoMapFrom(typeof(ViewThanhToan))]
    public class ViewThanhToanDto : EntityDto<int>
    {
        public int ThanhToanId { get; set; }
        public int LichHenId { get; set; }
        public decimal? TongTien { get; set; }
        public string TrangThai { get; set; }
        public DateTime? NgayThanhToan { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string LoiDanDo { get; set; }
        public string ChiTietDichVuJson { get; set; }
    }

    [AutoMapFrom(typeof(ViewHoSoBenhNhan))]
    public class ViewHoSoBenhNhanDto : EntityDto<int>
    {
        public int KhachHangId { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public DateTime? NgaySinh { get; set; }
        public string GioiTinh { get; set; }
        public int? Tuoi { get; set; }
        public int LichHenId { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string LyDoKham { get; set; }
        public string TTPL { get; set; }
        public string TTTT { get; set; }
        public int? PhieuKhamId { get; set; }
        public string ChanDoan { get; set; }
        public string LoiDanDo { get; set; }
        public DateTime? NgayTaiKham { get; set; }
        public decimal TongTien { get; set; }
        public long LanKhamThuN { get; set; }
    }
}
