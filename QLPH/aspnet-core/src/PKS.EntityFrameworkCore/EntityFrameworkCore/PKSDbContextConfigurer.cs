using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Npgsql.EntityFrameworkCore.PostgreSQL.Infrastructure;
using System.Data.Common;

namespace PKS.EntityFrameworkCore;

public static class PKSDbContextConfigurer
{
    public static void Configure(DbContextOptionsBuilder<PKSDbContext> builder, string connectionString)
    {
        builder.ConfigureWarnings(warnings => warnings.Ignore(RelationalEventId.PendingModelChangesWarning));
        builder.UseNpgsql(connectionString, options =>
        {
            options.MigrationsAssembly(typeof(PKSDbContext).Assembly.FullName);
        });
    }

    public static void Configure(DbContextOptionsBuilder<PKSDbContext> builder, DbConnection connection)
    {
        builder.ConfigureWarnings(warnings => warnings.Ignore(RelationalEventId.PendingModelChangesWarning));
        builder.UseNpgsql(connection, options =>
        {
            options.MigrationsAssembly(typeof(PKSDbContext).Assembly.FullName);
        });
    }
}
