using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("KhachHangs", Schema = "bsh")]
    public class KhachHang : FullAuditedEntity
    {
        [Key]
        public int KhachHangId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => KhachHangId;
            set { /* nothing */ }
        }

        [Required]
        [MaxLength(100)]
        public string HoTen { get; set; }

        [Required]
        [MaxLength(15)]
        public string SoDienThoai { get; set; }

        public DateTime? NgaySinh { get; set; }

        [MaxLength(10)]
        public string GioiTinh { get; set; }

        [MaxLength(200)]
        public string DiaChi { get; set; }
    }
}
