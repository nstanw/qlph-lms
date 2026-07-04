using Abp.AutoMapper;
using Abp.Modules;
using Abp.Reflection.Extensions;
using PKS.Authorization;

namespace PKS;

[DependsOn(
    typeof(PKSCoreModule),
    typeof(AbpAutoMapperModule))]
public class PKSApplicationModule : AbpModule
{
    public override void PreInitialize()
    {
        Configuration.Authorization.Providers.Add<PKSAuthorizationProvider>();
    }

    public override void Initialize()
    {
        var thisAssembly = typeof(PKSApplicationModule).GetAssembly();

        IocManager.RegisterAssemblyByConvention(thisAssembly);

        Configuration.Modules.AbpAutoMapper().Configurators.Add(
            // Scan the assembly for classes which inherit from AutoMapper.Profile
            cfg => cfg.AddMaps(thisAssembly)
        );
    }
}
