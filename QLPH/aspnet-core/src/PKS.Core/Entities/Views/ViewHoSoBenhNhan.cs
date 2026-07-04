using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities;

namespace PKS.Entities.Views
{
    [Table("ViewHoSoBenhNhans", Schema = "bsh")]
    public class ViewHoSoBenhNhan : Entity<int>
    {
        [Key]
        public int KhachHangId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => KhachHangId;
            set { /* nothing */ }
        }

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
