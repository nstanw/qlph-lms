using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("VideoBaiGiangs", Schema = "qlph")]
    public class VideoBaiGiang : FullAuditedEntity
    {
        [Key]
        public int VideoId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => VideoId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        [Required]
        [MaxLength(200)]
        public string TieuDe { get; set; }

        [MaxLength(1000)]
        public string MoTa { get; set; }

        [Required]
        [MaxLength(500)]
        public string VideoUrl { get; set; }

        [MaxLength(50)]
        public string ThoiLuong { get; set; }

        public DateTime NgayHoc { get; set; }
    }
}
