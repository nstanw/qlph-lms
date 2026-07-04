using Abp.Authorization;
using Abp.Runtime.Session;
using PKS.Configuration.Dto;
using System.Threading.Tasks;

namespace PKS.Configuration;

[AbpAuthorize]
public class ConfigurationAppService : PKSAppServiceBase, IConfigurationAppService
{
    public async Task ChangeUiTheme(ChangeUiThemeInput input)
    {
        await SettingManager.ChangeSettingForUserAsync(AbpSession.ToUserIdentifier(), AppSettingNames.UiTheme, input.Theme);
    }
}
