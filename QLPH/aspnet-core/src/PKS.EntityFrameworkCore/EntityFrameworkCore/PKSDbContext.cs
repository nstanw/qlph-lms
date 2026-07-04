using Abp.Zero.EntityFrameworkCore;
using PKS.Authorization.Roles;
using PKS.Authorization.Users;
using PKS.MultiTenancy;
using Microsoft.EntityFrameworkCore;
using PKS.Entities;
using PKS.Entities.Views;
using PKS.Entities.QLPH;
using PKS.Models.DanhMucs.Parameters;

namespace PKS.EntityFrameworkCore;

public class PKSDbContext : AbpZeroDbContext<Tenant, Role, User, PKSDbContext>
{
    /* Define a DbSet for each entity of the application */

    // Bảng
    public virtual DbSet<KhachHang> KhachHangs { get; set; }
    public virtual DbSet<LichHen> LichHens { get; set; }
    public virtual DbSet<ChiSoSinhHieu> ChiSoSinhHieus { get; set; }
    public virtual DbSet<PhieuKham> PhieuKhams { get; set; }
    public virtual DbSet<DichVu> DichVus { get; set; }
    public virtual DbSet<PhieuKhamDichVu> PhieuKhamDichVus { get; set; }
    public virtual DbSet<ThanhToan> ThanhToans { get; set; }

    // Phân hệ QLPH
    public virtual DbSet<HocSinh> HocSinhs { get; set; }
    public virtual DbSet<PhuHuynh> PhuHuynhs { get; set; }
    public virtual DbSet<PhuHuynhHocSinh> PhuHuynhHocSinhs { get; set; }
    public virtual DbSet<ThoiKhoaBieu> ThoiKhoaBieus { get; set; }
    public virtual DbSet<BaiTapTruong> BaiTapTruongs { get; set; }
    public virtual DbSet<DiemSo> DiemSos { get; set; }
    public virtual DbSet<VideoBaiGiang> VideoBaiGiangs { get; set; }
    public virtual DbSet<BaiTapDayThem> BaiTapDayThems { get; set; }
    public virtual DbSet<DinhHuongCaNhan> DinhHuongCaNhans { get; set; }
    public virtual DbSet<DanhGiaPhatTrien> DanhGiaPhatTriens { get; set; }

    // DanhMucs
    public virtual DbSet<Parameter> Parameters { get; set; }

    // Views
    public virtual DbSet<ViewKhachHang> ViewKhachHangs { get; set; }
    public virtual DbSet<ViewLichHenTrongNgay> ViewLichHenTrongNgays { get; set; }
    public virtual DbSet<ViewHangCho> ViewHangChos { get; set; }
    public virtual DbSet<ViewPhieuKhamDayDu> ViewPhieuKhamDayDus { get; set; }
    public virtual DbSet<ViewThanhToan> ViewThanhToans { get; set; }
    public virtual DbSet<ViewHoSoBenhNhan> ViewHoSoBenhNhans { get; set; }

    public PKSDbContext(DbContextOptions<PKSDbContext> options)
        : base(options)
    {
    }
}
