using System.ComponentModel.DataAnnotations;

namespace PKS.LichHens.Dto
{
    public class UpdateNhacHenInput
    {
        [Required]
        public int LichHenId { get; set; }

        [Required]
        [MaxLength(10)]
        public string TTNH { get; set; }

        [MaxLength(500)]
        public string GhiChuNhacHen { get; set; }
    }
}
