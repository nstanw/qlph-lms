using System.ComponentModel.DataAnnotations;
using Abp.AutoMapper;
using PKS.Entities;

namespace PKS.DichVus.Dto
{
    [AutoMapTo(typeof(DichVu))]
    public class CreateDichVuInput
    {
        [Required]
        [MaxLength(200)]
        public string TenDichVu { get; set; }

        [MaxLength(100)]
        public string NhomDichVu { get; set; }

        public decimal DonGia { get; set; }
    }

    [AutoMapTo(typeof(DichVu))]
    public class UpdateDichVuInput : CreateDichVuInput
    {
        public int DichVuId { get; set; }
        public bool TrangThai { get; set; }
    }
}
