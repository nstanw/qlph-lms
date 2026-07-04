using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("DiemSos", Schema = "qlph")]
    public class DiemSo : FullAuditedEntity
    {
        [Key]
        public int DiemSoId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => DiemSoId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        [Required]
        [MaxLength(100)]
        public string MonHoc { get; set; }

        public decimal Diem { get; set; }

        public int XuHuong { get; set; } // 0: Giảm, 1: Ổn định, 2: Tăng

        [MaxLength(1000)]
        public string NhanXet { get; set; }

        public DateTime NgayNhap { get; set; }
    }
}
