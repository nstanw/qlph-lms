using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities;

namespace PKS.Entities.Views
{
    [Table("ViewThanhToans", Schema = "bsh")]
    public class ViewThanhToan : Entity<int>
    {
        [Key]
        public int ThanhToanId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => ThanhToanId;
            set { /* nothing */ }
        }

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
}
