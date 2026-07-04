using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("ThoiKhoaBieus", Schema = "qlph")]
    public class ThoiKhoaBieu : FullAuditedEntity
    {
        [Key]
        public int ThoiKhoaBieuId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => ThoiKhoaBieuId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        public int Thu { get; set; }

        public int Tiet { get; set; }

        [Required]
        [MaxLength(100)]
        public string MonHocTiengNga { get; set; }

        [MaxLength(100)]
        public string MonHocTiengViet { get; set; }

        [MaxLength(100)]
        public string GiaoVien { get; set; }

        [MaxLength(50)]
        public string PhongHoc { get; set; }

        [MaxLength(5)]
        public string ThoiGianBatDau { get; set; }

        [MaxLength(5)]
        public string ThoiGianKetThuc { get; set; }

        [MaxLength(500)]
        public string GhiChu { get; set; }
    }
}
