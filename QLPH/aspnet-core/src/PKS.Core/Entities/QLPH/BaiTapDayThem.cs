using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("BaiTapDayThems", Schema = "qlph")]
    public class BaiTapDayThem : FullAuditedEntity
    {
        [Key]
        public int BaiTapDayThemId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => BaiTapDayThemId;
            set { /* nothing */ }
        }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }

        [Required]
        [MaxLength(200)]
        public string TieuDe { get; set; }

        [MaxLength(2000)]
        public string NoiDung { get; set; }

        public DateTime HanNop { get; set; }

        public int TrangThai { get; set; } // 0: Chưa nộp, 1: Đã nộp, 2: Đã chữa, 3: Cần làm lại

        [MaxLength(500)]
        public string FileGiaoBai { get; set; }

        [MaxLength(500)]
        public string FileNopBai { get; set; }

        [MaxLength(2000)]
        public string NhanXetGiaoVien { get; set; }

        public decimal? DiemSo { get; set; }
    }
}
