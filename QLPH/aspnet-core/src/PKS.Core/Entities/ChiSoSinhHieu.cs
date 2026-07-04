using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("ChiSoSinhHieus", Schema = "bsh")]
    public class ChiSoSinhHieu : FullAuditedEntity
    {
        [Key]
        public int ChiSoId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => ChiSoId;
            set { /* nothing */ }
        }

        public int LichHenId { get; set; }

        [ForeignKey("LichHenId")]
        public virtual LichHen LichHen { get; set; }

        public int? HuyetApTamThu { get; set; }

        public int? HuyetApTamTruong { get; set; }

        public decimal? CanNang { get; set; }

        public decimal? ChieuCao { get; set; }

        public decimal? NhietDo { get; set; }

        public int? NhipTim { get; set; }

        public DateTime? NgayKinhCuoi { get; set; }

        [MaxLength(500)]
        public string GhiChu { get; set; }
    }
}
