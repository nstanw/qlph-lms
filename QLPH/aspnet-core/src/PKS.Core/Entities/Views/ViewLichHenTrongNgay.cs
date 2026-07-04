using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities;

namespace PKS.Entities.Views
{
    [Table("ViewLichHenTrongNgays", Schema = "bsh")]
    public class ViewLichHenTrongNgay : Entity<int>
    {
        [Key]
        public int LichHenId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => LichHenId;
            set { /* nothing */ }
        }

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
}
