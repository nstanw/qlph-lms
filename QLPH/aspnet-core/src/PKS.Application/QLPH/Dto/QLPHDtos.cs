using System;
using System.Collections.Generic;
using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities.QLPH;

namespace PKS.QLPH.Dto
{
    [AutoMapFrom(typeof(PhuHuynh))]
    public class PhuHuynhDto : FullAuditedEntityDto
    {
        public int PhuHuynhId { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public string Email { get; set; }
        public string DiaChi { get; set; }
        public long? UserId { get; set; }
    }

    [AutoMapFrom(typeof(HocSinh))]
    public class HocSinhDto : FullAuditedEntityDto
    {
        public int HocSinhId { get; set; }
        public string HoTen { get; set; }
        public DateTime NgaySinh { get; set; }
        public string GioiTinh { get; set; }
        public string Lop { get; set; }
        public string Truong { get; set; }
    }

    [AutoMapFrom(typeof(ThoiKhoaBieu))]
    public class ThoiKhoaBieuDto : FullAuditedEntityDto
    {
        public int ThoiKhoaBieuId { get; set; }
        public int HocSinhId { get; set; }
        public int Thu { get; set; }
        public int Tiet { get; set; }
        public string MonHocTiengNga { get; set; }
        public string MonHocTiengViet { get; set; }
        public string GiaoVien { get; set; }
        public string PhongHoc { get; set; }
        public string ThoiGianBatDau { get; set; }
        public string ThoiGianKetThuc { get; set; }
        public string GhiChu { get; set; }
    }

    [AutoMapFrom(typeof(BaiTapTruong))]
    public class BaiTapTruongDto : FullAuditedEntityDto
    {
        public int BaiTapTruongId { get; set; }
        public int HocSinhId { get; set; }
        public string MonHoc { get; set; }
        public string NoiDungGoc { get; set; }
        public string NoiDungDich { get; set; }
        public DateTime HanNop { get; set; }
        public int TrangThai { get; set; }
        public string FileDinhKem { get; set; }
    }

    [AutoMapFrom(typeof(DiemSo))]
    public class DiemSoDto : FullAuditedEntityDto
    {
        public int DiemSoId { get; set; }
        public int HocSinhId { get; set; }
        public string MonHoc { get; set; }
        public decimal Diem { get; set; }
        public int XuHuong { get; set; }
        public string NhanXet { get; set; }
        public DateTime NgayNhap { get; set; }
    }

    [AutoMapFrom(typeof(VideoBaiGiang))]
    public class VideoDto : FullAuditedEntityDto
    {
        public int VideoId { get; set; }
        public int HocSinhId { get; set; }
        public string TieuDe { get; set; }
        public string MoTa { get; set; }
        public string VideoUrl { get; set; }
        public string ThoiLuong { get; set; }
        public DateTime NgayHoc { get; set; }
    }

    [AutoMapFrom(typeof(BaiTapDayThem))]
    public class BaiTapDayThemDto : FullAuditedEntityDto
    {
        public int BaiTapDayThemId { get; set; }
        public int HocSinhId { get; set; }
        public string TieuDe { get; set; }
        public string NoiDung { get; set; }
        public DateTime HanNop { get; set; }
        public int TrangThai { get; set; }
        public string FileGiaoBai { get; set; }
        public string FileNopBai { get; set; }
        public string NhanXetGiaoVien { get; set; }
        public decimal? DiemSo { get; set; }
    }

    [AutoMapFrom(typeof(DinhHuongCaNhan))]
    public class DinhHuongDto : FullAuditedEntityDto
    {
        public int DinhHuongId { get; set; }
        public int HocSinhId { get; set; }
        public string Thang { get; set; }
        public string MucTieuThang { get; set; }
        public string DiemYeu { get; set; }
        public string ChienLuoc { get; set; }
        public string Tuan1 { get; set; }
        public string Tuan2 { get; set; }
        public string Tuan3 { get; set; }
        public string Tuan4 { get; set; }
    }

    [AutoMapFrom(typeof(DanhGiaPhatTrien))]
    public class DanhGiaDto : FullAuditedEntityDto
    {
        public int DanhGiaId { get; set; }
        public int HocSinhId { get; set; }
        public string Thang { get; set; }
        public int KienThuc { get; set; }
        public int KyNangLamBai { get; set; }
        public int TuHoc { get; set; }
        public int TapTrung { get; set; }
        public string NhanXetGiaoVien { get; set; }
        public string DeXuatThangSau { get; set; }
    }

    public class DashboardSummaryDto
    {
        public int ThoiKhoaBieuHomNay { get; set; }
        public int BaiTapCanNop { get; set; }
        public int KiemTraSapToi { get; set; }
        public decimal? DiemTrungBinhMoi { get; set; }
        public bool CoCanhBaoDiemGiam { get; set; }
        public List<string> ThongBaoNhacLich { get; set; }
    }

    public class NopBaiInput
    {
        public int Id { get; set; }
        public string FilePath { get; set; }
    }

    public class UpdateTrangThaiInput
    {
        public int Id { get; set; }
        public int TrangThai { get; set; }
        public string FilePath { get; set; }
    }
}
