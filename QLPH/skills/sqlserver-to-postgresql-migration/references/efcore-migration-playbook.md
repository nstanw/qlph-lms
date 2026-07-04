# EF Core Migration Playbook

## When old migrations are the problem

If old migrations embed SQL Server assumptions, use this order:

1. Update provider package and `UseNpgsql`.
2. Fix model snapshot provider metadata.
3. Repair old migration annotations and column types.
4. Build.
5. Run migration or schema creation against PostgreSQL.
6. Inspect the first failing migration carefully.

## High-value search patterns

```bash
rg -n "SqlServer:ValueGenerationStrategy|SqlServerValueGenerationStrategy|datetime2|uniqueidentifier|nvarchar|maxLength|bit" src
```

## Common fixes

- Replace SQL Server provider metadata with Npgsql metadata.
- Replace SQL Server column type literals with PostgreSQL equivalents.
- Add `using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;` where needed.
- Review custom `migrationBuilder.Sql(...)` calls manually.

## Decision point

Stop repairing history and propose a clean PostgreSQL baseline when:

- there are many hand-written SQL Server statements
- migration failures keep moving between old files
- the time to fully repair history exceeds the value of preserving it

## Pragmatic fallback

If the current EF model is correct but migration history is too expensive to fix immediately:

- generate the schema from the current model in PostgreSQL
- validate app startup and API behavior
- document that a future clean baseline migration is recommended

This is acceptable only if it is clearly reported.
