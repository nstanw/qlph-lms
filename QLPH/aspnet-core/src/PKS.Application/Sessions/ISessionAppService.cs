using Abp.Application.Services;
using PKS.Sessions.Dto;
using System.Threading.Tasks;

namespace PKS.Sessions;

public interface ISessionAppService : IApplicationService
{
    Task<GetCurrentLoginInformationsOutput> GetCurrentLoginInformations();
}
