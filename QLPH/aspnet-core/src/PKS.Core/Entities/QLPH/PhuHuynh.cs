using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;
using PKS.Authorization.Users;

namespace PKS.Entities.QLPH
{
    [Table("PhuHuynhs", Schema = "qlph")]
    public class PhuHuynh : FullAuditedEntity
    {
        [Key]
        public int PhuHuynhId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => PhuHuynhId;
            set { /* nothing */ }
        }

        [Required]
        [MaxLength(100)]
        public string HoTen { get; set; }

        [MaxLength(15)]
        public string SoDienThoai { get; set; }

        [MaxLength(100)]
        public string Email { get; set; }

        [MaxLength(200)]
        public string DiaChi { get; set; }

        public long? UserId { get; set; }

        [ForeignKey("UserId")]
        public virtual User User { get; set; }
    }
}
