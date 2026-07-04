using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Abp.Application.Services;
using PKS.DTO;

namespace PKS.NhanViens
{
    public class ViewViTriLamViecMockDto
    {
        public int MaViTriLamViec { get; set; }
        public string TenViTriLamViec { get; set; }
        public string MoTaViTriLamViec { get; set; }
    }

    public class ViTriLamViecAppService : PKSAppServiceBase, IApplicationService
    {
        public PagedResultTotalDto<ViewViTriLamViecMockDto> GetAll(InputGetAllDto input)
        {
            var list = new List<ViewViTriLamViecMockDto>
            {
                new ViewViTriLamViecMockDto { MaViTriLamViec = 1, TenViTriLamViec = "Hiệu Trưởng", MoTaViTriLamViec = "Quản lý toàn trường" },
                new ViewViTriLamViecMockDto { MaViTriLamViec = 2, TenViTriLamViec = "Giáo Viên Chủ Nhiệm", MoTaViTriLamViec = "Giảng dạy và chủ nhiệm lớp" },
                new ViewViTriLamViecMockDto { MaViTriLamViec = 3, TenViTriLamViec = "Nhân Viên Hành Chính", MoTaViTriLamViec = "Hỗ trợ nghiệp vụ học vụ" }
            };

            return new PagedResultTotalDto<ViewViTriLamViecMockDto>(list.Count, list);
        }
    }
}
