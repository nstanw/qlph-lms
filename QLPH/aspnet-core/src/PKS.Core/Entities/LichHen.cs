using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Abp.Domain.Entities.Auditing;

namespace PKS.Entities
{
    [Table("LichHens", Schema = "bsh")]
    public class LichHen : FullAuditedEntity
    {
        [Key]
        public int LichHenId { get; set; }

        [NotMapped]
        public override int Id
        {
            get => LichHenId;
            set { /* nothing */ }
        }

        public int KhachHangId { get; set; }

        [ForeignKey("KhachHangId")]
        public virtual KhachHang KhachHang { get; set; }

        public DateTime NgayHen { get; set; }

        public TimeSpan GioHen { get; set; }

        [MaxLength(500)]
        public string LyDoKham { get; set; }

        [MaxLength(10)]
        public string TTPL { get; set; } = "TT_P";  // Trạng thái phiếu lịch

        [MaxLength(10)]
        public string TTLT { get; set; }  // Trạng thái lễ tân

        [MaxLength(10)]
        public string TTBS { get; set; }  // Trạng thái bác sĩ

        [MaxLength(10)]
        public string TTTT { get; set; }  // Trạng thái thanh toán

        [MaxLength(10)]
        public string TTNH { get; set; } = "TT_P"; // Trạng thái nhắc hẹn

        [MaxLength(500)]
        public string GhiChuNhacHen { get; set; }

        [MaxLength(500)]
        public string GhiChu { get; set; }
    }
}
