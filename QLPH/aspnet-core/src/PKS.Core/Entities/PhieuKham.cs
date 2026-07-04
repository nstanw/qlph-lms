using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("PhieuKhams", Schema = "bsh")]
    public class PhieuKham : FullAuditedEntity
    {
        [Key]
        public int PhieuKhamId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => PhieuKhamId;
            set { /* nothing */ }
        }

        public int LichHenId { get; set; }

        [ForeignKey("LichHenId")]
        public virtual LichHen LichHen { get; set; }

        [MaxLength(1000)]
        public string ChanDoan { get; set; }

        [MaxLength(1000)]
        public string TrieuChung { get; set; }

        [MaxLength(1000)]
        public string LoiDanDo { get; set; }

        public DateTime? NgayTaiKham { get; set; }
    }
}
