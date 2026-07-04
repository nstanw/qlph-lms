using PKS.Configuration.Dto;
using System.Threading.Tasks;

namespace PKS.Configuration;

public interface IConfigurationAppService
{
    Task ChangeUiTheme(ChangeUiThemeInput input);
}
