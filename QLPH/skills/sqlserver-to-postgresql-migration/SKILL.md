---
name: sqlserver-to-postgresql-migration
description: Use when migrating an application, EF Core model, migrations, connection strings, Docker stack, or runtime behavior from SQL Server to PostgreSQL. Covers provider replacement, type mapping, migration repair, timestamp handling, Dockerized PostgreSQL bring-up, validation, rollout risks, and post-migration verification for .NET/EF Core systems.
---

# SQL Server to PostgreSQL Migration

Use this skill when the task is to move an application from SQL Server to PostgreSQL, especially for .NET and EF Core projects with existing migrations and Docker-based local development.

## When to use this skill

- The app currently uses SQL Server and must run on PostgreSQL.
- EF Core migrations contain SQL Server-specific annotations or column types.
- The user needs a practical migration path, not just theory.
- Docker should be used for local PostgreSQL.
- Runtime verification matters: app startup, Swagger, API calls, logs, and resource usage.

## What this skill assumes

- You can inspect and edit the application source.
- You can run the app locally.
- You can run PostgreSQL in Docker.
- The existing SQL Server schema may have leaked into migrations, snapshots, or raw SQL.

## Workflow

### 1. Establish the real migration surface

Inspect all of these before changing code:

- EF Core provider packages in `*.csproj`
- `DbContext` provider configuration
- connection strings in app and migrator
- Docker or deployment manifests
- EF Core migrations and model snapshot
- raw SQL, SQL functions, SQL views, SQL scripts
- seed code
- app startup config, especially URLs and HTTPS

Search patterns:

```bash
rg -n "UseSqlServer|SqlServer|ConnectionStrings|datetime2|uniqueidentifier|nvarchar|bit|IdentityColumn|timestamp|raw sql|FromSql|ExecuteSql" .
```

If the project is large or unfamiliar, read [references/checklist.md](references/checklist.md) first.

### 2. Replace the EF Core provider cleanly

Typical actions:

- remove SQL Server EF provider package
- add Npgsql EF Core provider package
- replace `UseSqlServer(...)` with `UseNpgsql(...)`
- keep provider configuration centralized if the project already does that

Do not change multiple configuration paths inconsistently. If the app has a host and a migrator, update both.

### 3. Move configuration to PostgreSQL

Update:

- host connection string
- migrator connection string
- environment-specific config
- Docker Compose or container env vars

Ensure all execution paths point to the same PostgreSQL instance during validation.

### 4. Bring up PostgreSQL first

Prefer Docker for repeatable local validation.

Minimum validation:

- container starts
- port mapping is correct
- credentials are known
- target database exists or can be created

If the user asks for Docker and it is not installed, install Docker before app work continues.

### 5. Audit migrations and snapshot for SQL Server residue

This is usually the highest-friction part.

Check:

- migration files
- model snapshot
- hand-written migration SQL

Common SQL Server to PostgreSQL mappings:

| SQL Server | PostgreSQL |
|---|---|
| `datetime2` | `timestamp without time zone` |
| `datetimeoffset` | `timestamp with time zone` |
| `uniqueidentifier` | `uuid` |
| `bit` | `boolean` |
| `nvarchar(max)` | `text` |
| `nvarchar(n)` | `character varying(n)` |
| `SqlServer:ValueGenerationStrategy` | `Npgsql:ValueGenerationStrategy` |
| `SqlServerValueGenerationStrategy.IdentityColumn` | `NpgsqlValueGenerationStrategy.IdentityByDefaultColumn` |

If migrations are edited to use Npgsql metadata, ensure files include:

```csharp
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
```

Read [references/efcore-migration-playbook.md](references/efcore-migration-playbook.md) when touching old migrations.

### 6. Decide how to handle migration history

Choose one of these paths explicitly:

- Keep and repair historical migrations.
- Generate a clean PostgreSQL baseline migration.
- Create schema from the current model, then align migrations later.

Preferred decision rule:

- Keep historical migrations only if they can be repaired with acceptable effort and low risk.
- If migration history is long and SQL Server-specific, prefer a fresh PostgreSQL baseline for long-term maintainability.

If you use a temporary pragmatic path to get the app up, state that clearly in the final report.

### 7. Handle DateTime semantics early

PostgreSQL via Npgsql is stricter than SQL Server.

Watch for:

- `DateTime.Kind=Local` vs UTC
- `timestamp with time zone` vs `timestamp without time zone`
- seed data using local time
- serialization assumptions in API DTOs

Short-term compatibility option:

```csharp
AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);
```

Use this only when needed to unblock startup or legacy behavior. Document it and recommend a long-term cleanup.

Read [references/datetime-guidance.md](references/datetime-guidance.md) before changing timestamp behavior.

### 8. Validate startup and real traffic

Do not stop at build success.

Required validation:

- solution or target project builds
- host starts
- database connection succeeds
- seed/init completes
- Swagger or equivalent health surface loads
- at least one real API call succeeds

Example checks:

```bash
curl http://localhost:44311/swagger/index.html
curl http://localhost:44311/swagger/v1/swagger.json
curl http://localhost:44311/api/services/app/Session/GetCurrentLoginInformations
```

### 9. Validate runtime URLs, not just config intent

Launch settings can say HTTPS while Kestrel actually binds HTTP. Verify the real listening endpoint from logs or socket state, then align config if needed.

Example checks:

```bash
ss -ltnp
rg -n "Now listening on|Overriding address" App_Data/Logs/ Logs.txt .
```

### 10. Measure resource usage for deployment sizing

Capture both:

- app process CPU/RAM
- PostgreSQL container CPU/RAM

Measure:

- idle baseline after startup settles
- light traffic
- if feasible, a brief burst test

Example commands:

```bash
ps -p <pid> -o pid,%cpu,%mem,rss,vsz,cmd
docker stats --no-stream
```

Read [references/resource-sizing.md](references/resource-sizing.md) before recommending a VPS.

## Output expectations

When you finish a migration task with this skill, provide:

1. Exact runtime status
2. What was changed
3. What remains risky
4. Which temporary compatibility shims were used
5. The correct local URL to test
6. Resource measurements and a VPS sizing recommendation

## Non-negotiable cautions

- Do not claim success from `dotnet build` alone.
- Do not assume HTTPS is working because launch settings mention it.
- Do not ignore raw SQL just because EF Core compiles.
- Do not silently suppress migration drift without documenting it.
- Do not treat Dockerized PostgreSQL startup as proof the app can actually use it.

## References

- For full migration checklist: [references/checklist.md](references/checklist.md)
- For EF Core migration repair: [references/efcore-migration-playbook.md](references/efcore-migration-playbook.md)
- For DateTime and timestamp risks: [references/datetime-guidance.md](references/datetime-guidance.md)
- For CPU/RAM measurement and VPS sizing: [references/resource-sizing.md](references/resource-sizing.md)
