using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("DanhGiaPhatTriens", Schema = "qlph")]
    public class DanhGiaPhatTrien : FullAuditedEntity
    {
        [Key]
        public int DanhGiaId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => DanhGiaId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        [Required]
        [MaxLength(7)]
        public string Thang { get; set; } // yyyy-MM

        public int KienThuc { get; set; } // %

        public int KyNangLamBai { get; set; } // %

        public int TuHoc { get; set; } // %

        public int TapTrung { get; set; } // %

        [MaxLength(2000)]
        public string NhanXetGiaoVien { get; set; }

        [MaxLength(2000)]
        public string DeXuatThangSau { get; set; }
    }
}
