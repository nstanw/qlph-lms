using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities;

namespace PKS.DichVus.Dto
{
    [AutoMapFrom(typeof(DichVu))]
    public class DichVuDto : FullAuditedEntityDto
    {
        public int DichVuId { get; set; }
        public string TenDichVu { get; set; }
        public string NhomDichVu { get; set; }
        public decimal DonGia { get; set; }
        public bool TrangThai { get; set; }
    }
}
