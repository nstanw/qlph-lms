using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("ThanhToans", Schema = "bsh")]
    public class ThanhToan : FullAuditedEntity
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

        [ForeignKey("LichHenId")]
        public virtual LichHen LichHen { get; set; }

        public decimal? TongTien { get; set; }

        [MaxLength(10)]
        public string TrangThai { get; set; } = "TT_P";

        public DateTime? NgayThanhToan { get; set; }

        [MaxLength(200)]
        public string GhiChu { get; set; }
    }
}
