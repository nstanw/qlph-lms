using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("DichVus", Schema = "bsh")]
    public class DichVu : FullAuditedEntity
    {
        [Key]
        public int DichVuId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => DichVuId;
            set { /* nothing */ }
        }

        [Required]
        [MaxLength(200)]
        public string TenDichVu { get; set; }

        [MaxLength(100)]
        public string NhomDichVu { get; set; }

        public decimal DonGia { get; set; }

        public bool TrangThai { get; set; } = true;
    }
}
