using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities;

namespace PKS.Entities.Views
{
    [Table("ViewKhachHangs", Schema = "bsh")]
    public class ViewKhachHang : Entity<int>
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
        public string DiaChi { get; set; }
        public DateTime CreationTime { get; set; }
    }
}
