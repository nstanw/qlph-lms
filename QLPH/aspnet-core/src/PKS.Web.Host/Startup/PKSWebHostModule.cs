using Abp.Modules;
using Abp.Reflection.Extensions;
using PKS.Configuration;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;

namespace PKS.Web.Host.Startup
{
    [DependsOn(
       typeof(PKSWebCoreModule))]
    public class PKSWebHostModule : AbpModule
    {
        private readonly IWebHostEnvironment _env;
        private readonly IConfigurationRoot _appConfiguration;

        public PKSWebHostModule(IWebHostEnvironment env)
        {
            _env = env;
            _appConfiguration = env.GetAppConfiguration();
        }

        public override void Initialize()
        {
            IocManager.RegisterAssemblyByConvention(typeof(PKSWebHostModule).GetAssembly());
        }
    }
}
