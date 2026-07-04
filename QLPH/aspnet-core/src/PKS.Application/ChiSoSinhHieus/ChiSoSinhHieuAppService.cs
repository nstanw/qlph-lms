using System.ComponentModel.DataAnnotations;
using System.Threading.Tasks;
using Abp.Application.Services;
using Abp.Authorization;
using Abp.Domain.Repositories;
using Abp.AutoMapper;
using PKS.Entities;
using System;

namespace PKS.ChiSoSinhHieus
{
    [AutoMapTo(typeof(ChiSoSinhHieu))]
    public class CreateChiSoSinhHieuInput
    {
        public int LichHenId { get; set; }
        public int? HuyetApTamThu { get; set; }
        public int? HuyetApTamTruong { get; set; }
        public decimal? CanNang { get; set; }
        public decimal? ChieuCao { get; set; }
        public decimal? NhietDo { get; set; }
        public int? NhipTim { get; set; }
        public DateTime? NgayKinhCuoi { get; set; }
        public string GhiChu { get; set; }
    }

    [AbpAuthorize]
    public class ChiSoSinhHieuAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<ChiSoSinhHieu> _chiSoRepository;
        private readonly IRepository<LichHen> _lichHenRepository;

        public ChiSoSinhHieuAppService(
            IRepository<ChiSoSinhHieu> chiSoRepository,
            IRepository<LichHen> lichHenRepository)
        {
            _chiSoRepository = chiSoRepository;
            _lichHenRepository = lichHenRepository;
        }

        public async Task Create(CreateChiSoSinhHieuInput input)
        {
            var chiSo = ObjectMapper.Map<ChiSoSinhHieu>(input);
            await _chiSoRepository.InsertAsync(chiSo);

            // Cập nhật trạng thái lịch hẹn sau khi đo chỉ số
            var lichHen = await _lichHenRepository.FirstOrDefaultAsync(l => l.LichHenId == input.LichHenId);
            if (lichHen != null)
            {
                lichHen.TTLT = "TT_A"; // Đã đo xong
                lichHen.TTBS = "TT_P"; // Chờ bác sĩ khám
                await _lichHenRepository.UpdateAsync(lichHen);
            }
        }
    }
}
