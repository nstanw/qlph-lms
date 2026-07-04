using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities.QLPH
{
    [Table("PhuHuynhHocSinhs", Schema = "qlph")]
    public class PhuHuynhHocSinh : FullAuditedEntity
    {
        [Key]
        public int PhuHuynhHocSinhId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => PhuHuynhHocSinhId;
            set { /* nothing */ }
        }

        public int PhuHuynhId { get; set; }

        [ForeignKey("PhuHuynhId")]
        public virtual PhuHuynh PhuHuynh { get; set; }

        public int HocSinhId { get; set; }

        [ForeignKey("HocSinhId")]
        public virtual HocSinh HocSinh { get; set; }
    }
}
