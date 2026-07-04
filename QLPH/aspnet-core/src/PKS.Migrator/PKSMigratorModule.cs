using Abp.Events.Bus;
using Abp.Modules;
using Abp.Reflection.Extensions;
using PKS.Configuration;
using PKS.EntityFrameworkCore;
using PKS.Migrator.DependencyInjection;
using Castle.MicroKernel.Registration;
using Microsoft.Extensions.Configuration;

namespace PKS.Migrator;

[DependsOn(typeof(PKSEntityFrameworkModule))]
public class PKSMigratorModule : AbpModule
{
    private readonly IConfigurationRoot _appConfiguration;

    public PKSMigratorModule(PKSEntityFrameworkModule abpProjectNameEntityFrameworkModule)
    {
        abpProjectNameEntityFrameworkModule.SkipDbSeed = true;

        _appConfiguration = AppConfigurations.Get(
            typeof(PKSMigratorModule).GetAssembly().GetDirectoryPathOrNull()
        );
    }

    public override void PreInitialize()
    {
        Configuration.DefaultNameOrConnectionString = _appConfiguration.GetConnectionString(
            PKSConsts.ConnectionStringName
        );

        Configuration.BackgroundJobs.IsJobExecutionEnabled = false;
        Configuration.ReplaceService(
            typeof(IEventBus),
            () => IocManager.IocContainer.Register(
                Component.For<IEventBus>().Instance(NullEventBus.Instance)
            )
        );
    }

    public override void Initialize()
    {
        IocManager.RegisterAssemblyByConvention(typeof(PKSMigratorModule).GetAssembly());
        ServiceCollectionRegistrar.Register(IocManager);
    }
}
