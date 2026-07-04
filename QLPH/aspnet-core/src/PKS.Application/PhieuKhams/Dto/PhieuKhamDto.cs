using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities;

namespace PKS.PhieuKhams.Dto
{
    [AutoMapFrom(typeof(PhieuKham))]
    public class PhieuKhamDto : FullAuditedEntityDto
    {
        public int PhieuKhamId { get; set; }
        public int LichHenId { get; set; }
        public string ChanDoan { get; set; }
        public string TrieuChung { get; set; }
        public string LoiDanDo { get; set; }
        public DateTime? NgayTaiKham { get; set; }
    }

    public class CreatePhieuKhamInput
    {
        public int LichHenId { get; set; }
        
        [MaxLength(1000)]
        public string ChanDoan { get; set; }

        [MaxLength(1000)]
        public string TrieuChung { get; set; }

        [MaxLength(1000)]
        public string LoiDanDo { get; set; }

        public DateTime? NgayTaiKham { get; set; }

        public List<PhieuKhamDichVuInput> DichVus { get; set; }
    }

    public class PhieuKhamDichVuInput
    {
        public int DichVuId { get; set; }
        public int SoLuong { get; set; }
        public decimal DonGia { get; set; }
        public string GhiChu { get; set; }
    }
}
