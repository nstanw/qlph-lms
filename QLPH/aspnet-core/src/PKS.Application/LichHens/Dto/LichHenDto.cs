using System;
using System.ComponentModel.DataAnnotations;
using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities;
using PKS.KhachHangs.Dto;

namespace PKS.LichHens.Dto
{
    [AutoMapFrom(typeof(LichHen))]
    public class LichHenDto : FullAuditedEntityDto
    {
        public int LichHenId { get; set; }
        public int KhachHangId { get; set; }
        public KhachHangDto KhachHang { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        public string LyDoKham { get; set; }
        public string TTPL { get; set; }
        public string TTLT { get; set; }
        public string TTBS { get; set; }
        public string TTTT { get; set; }
        public string GhiChu { get; set; }
    }

    [AutoMapTo(typeof(LichHen))]
    public class CreateLichHenInput
    {
        public int KhachHangId { get; set; }
        public DateTime NgayHen { get; set; }
        public TimeSpan GioHen { get; set; }
        
        [MaxLength(500)]
        public string LyDoKham { get; set; }
    }
}
