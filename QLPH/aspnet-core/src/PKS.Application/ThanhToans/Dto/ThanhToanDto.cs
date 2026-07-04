using System;
using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities;

namespace PKS.ThanhToans.Dto
{
    [AutoMapFrom(typeof(ThanhToan))]
    public class ThanhToanDto : EntityDto<int>
    {
        public int ThanhToanId { get; set; }
        public int LichHenId { get; set; }
        public decimal? TongTien { get; set; }
        public string TrangThai { get; set; }
        public DateTime? NgayThanhToan { get; set; }
    }

    public class ProcessThanhToanInput
    {
        public int ThanhToanId { get; set; }
    }
}
