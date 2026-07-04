using Abp.AspNetCore;
using Abp.AspNetCore.TestBase;
using Abp.Modules;
using Abp.Reflection.Extensions;
using PKS.EntityFrameworkCore;
using PKS.Web.Startup;
using Microsoft.AspNetCore.Mvc.ApplicationParts;

namespace PKS.Web.Tests;

[DependsOn(
    typeof(PKSWebMvcModule),
    typeof(AbpAspNetCoreTestBaseModule)
)]
public class PKSWebTestModule : AbpModule
{
    public PKSWebTestModule(PKSEntityFrameworkModule abpProjectNameEntityFrameworkModule)
    {
        abpProjectNameEntityFrameworkModule.SkipDbContextRegistration = true;
    }

    public override void PreInitialize()
    {
        Configuration.UnitOfWork.IsTransactional = false; //EF Core InMemory DB does not support transactions.
    }

    public override void Initialize()
    {
        IocManager.RegisterAssemblyByConvention(typeof(PKSWebTestModule).GetAssembly());
    }

    public override void PostInitialize()
    {
        IocManager.Resolve<ApplicationPartManager>()
            .AddApplicationPartsIfNotAddedBefore(typeof(PKSWebMvcModule).Assembly);
    }
}