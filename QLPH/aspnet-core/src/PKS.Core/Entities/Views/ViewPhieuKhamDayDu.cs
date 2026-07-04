using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities;

namespace PKS.Entities.Views
{
    [Table("ViewPhieuKhamDayDus", Schema = "bsh")]
    public class ViewPhieuKhamDayDu : Entity<int>
    {
        [Key]
        public int PhieuKhamId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => PhieuKhamId;
            set { /* nothing */ }
        }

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
}
