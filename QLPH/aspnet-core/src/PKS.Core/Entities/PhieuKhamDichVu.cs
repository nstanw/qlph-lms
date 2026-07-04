using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("PhieuKhamDichVus", Schema = "bsh")]
    public class PhieuKhamDichVu : FullAuditedEntity
    {
        [Key]
        public int PhieuKhamDichVuId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => PhieuKhamDichVuId;
            set { /* nothing */ }
        }

        public int PhieuKhamId { get; set; }

        [ForeignKey("PhieuKhamId")]
        public virtual PhieuKham PhieuKham { get; set; }

        public int DichVuId { get; set; }

        [ForeignKey("DichVuId")]
        public virtual DichVu DichVu { get; set; }

        public int SoLuong { get; set; } = 1;

        public decimal DonGiaTaiThoiDiem { get; set; }

        [MaxLength(200)]
        public string GhiChu { get; set; }
    }
}
