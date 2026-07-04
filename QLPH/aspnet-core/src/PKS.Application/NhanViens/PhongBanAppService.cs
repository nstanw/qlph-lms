using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Abp.Application.Services;
using PKS.DTO;

namespace PKS.NhanViens
{
    public class PhongBanMockDto
    {
        public string Id { get; set; }
        public string Mapb { get; set; }
        public string Tenpb { get; set; }
        public bool IsActive { get; set; }
        public string Sodt { get; set; }
        public string MaTruongPhong { get; set; }
        public string TruongPhong { get; set; }
    }

    public class PhongBanAppService : PKSAppServiceBase, IApplicationService
    {
        public PagedResultTotalDto<PhongBanMockDto> GetAll(InputGetAllDto input)
        {
            var list = new List<PhongBanMockDto>
            {
                new PhongBanMockDto { Id = "PB01", Mapb = "PB01", Tenpb = "Phòng Ban Giám Hiệu", IsActive = true, Sodt = "0912345678", MaTruongPhong = "NV01", TruongPhong = "Nguyễn Văn Hùng" },
                new PhongBanMockDto { Id = "PB02", Mapb = "PB02", Tenpb = "Phòng Đào Tạo", IsActive = true, Sodt = "0912345679", MaTruongPhong = "NV02", TruongPhong = "Trần Thị Mai" },
                new PhongBanMockDto { Id = "PB03", Mapb = "PB03", Tenpb = "Phòng Quản Lý Học Sinh", IsActive = true, Sodt = "0912345680", MaTruongPhong = "NV03", TruongPhong = "Lê Hoàng Nam" }
            };

            return new PagedResultTotalDto<PhongBanMockDto>(list.Count, list);
        }
    }
}
