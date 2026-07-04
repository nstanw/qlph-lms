using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using Abp.Application.Services.Dto;
using Abp.AutoMapper;
using PKS.Entities;

namespace PKS.KhachHangs.Dto
{
    [AutoMapFrom(typeof(KhachHang))]
    public class KhachHangDto : FullAuditedEntityDto
    {
        public int KhachHangId { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public DateTime? NgaySinh { get; set; }
        public string GioiTinh { get; set; }
        public string DiaChi { get; set; }
    }

    [AutoMapTo(typeof(KhachHang))]
    public class CreateKhachHangInput
    {
        [Required]
        [MaxLength(100)]
        public string HoTen { get; set; }

        [Required]
        [MaxLength(15)]
        public string SoDienThoai { get; set; }

        public DateTime? NgaySinh { get; set; }

        [MaxLength(10)]
        public string GioiTinh { get; set; }

        [MaxLength(200)]
        public string DiaChi { get; set; }
    }
}
