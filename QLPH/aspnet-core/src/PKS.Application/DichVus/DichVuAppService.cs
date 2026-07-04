using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Abp.Application.Services;
using Abp.Authorization;
using Abp.Domain.Repositories;
using Abp.UI;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using PKS.DTO;
using PKS.DichVus.Dto;
using PKS.Entities;

namespace PKS.DichVus
{
    [AbpAuthorize]
    public class DichVuAppService : PKSAppServiceBase, IApplicationService
    {
        private readonly IRepository<DichVu> _dichVuRepository;

        public DichVuAppService(IRepository<DichVu> dichVuRepository)
        {
            _dichVuRepository = dichVuRepository;
        }

        public PagedResultTotalDto<DichVuDto> GetAll(InputGetAllDto input)
        {
            var tasks = _dichVuRepository.GetAll();

            if (!string.IsNullOrEmpty(input.q))
            {
                tasks = tasks.Where(d => d.TenDichVu.Contains(input.q)
                    || d.NhomDichVu.Contains(input.q)
                );
            }

            if (input.filter != null)
            {
                var filters = JsonConvert.DeserializeObject<List<FilterDto>>(input.filter);
                foreach (var filter in filters)
                {
                    var eq = filter.Operator;
                    if (filter.Value != null)
                        switch (filter.Property.ToLower().Trim())
                        {
                            case "trangthai":
                                if (bool.TryParse(filter.Value.ToString(), out bool trangThai))
                                    tasks = tasks.Where(d => d.TrangThai == trangThai);
                                break;
                            case "nhomdichvu":
                                var nhom = filter.Value.ToString();
                                tasks = eq == "neq"
                                    ? tasks.Where(d => d.NhomDichVu != nhom)
                                    : tasks.Where(d => d.NhomDichVu == nhom);
                                break;
                        }
                }
            }

            tasks = tasks.OrderBy(d => d.NhomDichVu).ThenBy(d => d.TenDichVu);
            var totalCount = tasks.Count();

            if (input.start.HasValue)
                tasks = tasks.Skip(input.start.Value);
            if (input.limit.HasValue)
                tasks = tasks.Take(input.limit.Value);

            var list = ObjectMapper.Map<List<DichVuDto>>(tasks.ToList());
            return new PagedResultTotalDto<DichVuDto>(totalCount, list);
        }

        public DichVuDto Get(int dichVuId)
        {
            var dichVu = _dichVuRepository.FirstOrDefault(d => d.DichVuId == dichVuId);
            return ObjectMapper.Map<DichVuDto>(dichVu);
        }

        public async Task Create(CreateDichVuInput input)
        {
            var checkDv = await _dichVuRepository.FirstOrDefaultAsync(d => d.TenDichVu == input.TenDichVu);
            if (checkDv != null)
            {
                throw new UserFriendlyException("Lỗi", "Tên dịch vụ đã tồn tại: " + input.TenDichVu);
            }

            var dichVu = ObjectMapper.Map<DichVu>(input);
            dichVu.TrangThai = true;
            await _dichVuRepository.InsertAsync(dichVu);
        }

        public async Task Update(UpdateDichVuInput input)
        {
            var dichVu = await _dichVuRepository.FirstOrDefaultAsync(d => d.DichVuId == input.DichVuId);
            if (dichVu == null)
            {
                throw new UserFriendlyException("Lỗi", "Không tìm thấy dịch vụ");
            }

            ObjectMapper.Map(input, dichVu);
            await _dichVuRepository.UpdateAsync(dichVu);
        }

        public async Task Delete(int dichVuId)
        {
            var dichVu = await _dichVuRepository.FirstOrDefaultAsync(d => d.DichVuId == dichVuId);
            if (dichVu != null)
            {
                await _dichVuRepository.DeleteAsync(dichVu);
            }
        }
    }
}
