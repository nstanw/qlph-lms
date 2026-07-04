using Abp.Application.Services;
using PKS.Authorization.Accounts.Dto;
using System.Threading.Tasks;

namespace PKS.Authorization.Accounts;

public interface IAccountAppService : IApplicationService
{
    Task<IsTenantAvailableOutput> IsTenantAvailable(IsTenantAvailableInput input);

    Task<RegisterOutput> Register(RegisterInput input);
}
