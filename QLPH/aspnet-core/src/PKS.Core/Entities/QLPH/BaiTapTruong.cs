using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("BaiTapTruongs", Schema = "qlph")]
    public class BaiTapTruong : FullAuditedEntity
    {
        [Key]
        public int BaiTapTruongId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => BaiTapTruongId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        [Required]
        [MaxLength(100)]
        public string MonHoc { get; set; }

        [MaxLength(1000)]
        public string NoiDungGoc { get; set; }

        [MaxLength(1000)]
        public string NoiDungDich { get; set; }

        public DateTime HanNop { get; set; }

        public int TrangThai { get; set; } // 0: Chưa xong, 1: Đang làm, 2: Đã xong

        [MaxLength(500)]
        public string FileDinhKem { get; set; }
    }
}
