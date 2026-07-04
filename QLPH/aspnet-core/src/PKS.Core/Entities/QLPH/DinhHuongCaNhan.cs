using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("DinhHuongCaNhans", Schema = "qlph")]
    public class DinhHuongCaNhan : FullAuditedEntity
    {
        [Key]
        public int DinhHuongId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => DinhHuongId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        [Required]
        [MaxLength(7)]
        public string Thang { get; set; } // yyyy-MM

        [MaxLength(1000)]
        public string MucTieuThang { get; set; }

        [MaxLength(1000)]
        public string DiemYeu { get; set; }

        [MaxLength(1000)]
        public string ChienLuoc { get; set; }

        [MaxLength(1000)]
        public string Tuan1 { get; set; }

        [MaxLength(1000)]
        public string Tuan2 { get; set; }

        [MaxLength(1000)]
        public string Tuan3 { get; set; }

        [MaxLength(1000)]
        public string Tuan4 { get; set; }
    }
}
