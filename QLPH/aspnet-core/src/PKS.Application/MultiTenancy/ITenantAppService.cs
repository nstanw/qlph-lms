using Abp.Application.Services;
using PKS.MultiTenancy.Dto;

namespace PKS.MultiTenancy;

public interface ITenantAppService : IAsyncCrudAppService<TenantDto, int, PagedTenantResultRequestDto, CreateTenantDto, TenantDto>
{
}

