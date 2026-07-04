using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("HocSinhs", Schema = "qlph")]
    public class HocSinh : FullAuditedEntity
    {
        [Key]
        public int HocSinhId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => HocSinhId;
            set { /* nothing */ }
        }

        [Required]
        [MaxLength(100)]
        public string HoTen { get; set; }

        public DateTime NgaySinh { get; set; }

        [MaxLength(10)]
        public string GioiTinh { get; set; }

        [MaxLength(50)]
        public string Lop { get; set; }

        [MaxLength(200)]
        public string Truong { get; set; }
    }
}
