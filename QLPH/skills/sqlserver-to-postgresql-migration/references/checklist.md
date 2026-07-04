# Migration Checklist

## Discovery

- Identify every project that connects to the database.
- Identify every config file containing a connection string.
- Identify every Docker, compose, Helm, or deploy manifest that references SQL Server.
- Search for raw SQL and SQL Server-specific syntax.
- Search all migrations and model snapshots for SQL Server-specific metadata.
- Identify startup seed code and any `DateTime.Now` usage.
- Verify real runtime URL binding from logs, not assumptions.

## Code changes

- Replace EF Core provider package.
- Replace provider bootstrapping code.
- Replace connection strings with PostgreSQL format.
- Update Docker manifests for PostgreSQL.
- Update migration metadata and SQL Server column types.
- Update snapshot metadata.
- Add temporary timestamp compatibility switch only if necessary.

## Validation

- Build target projects.
- Ensure PostgreSQL container is healthy.
- Verify the expected database exists.
- Start host and confirm it stays up.
- Load Swagger or another surface endpoint.
- Call at least one real API endpoint.
- Check logs for hidden exceptions during startup.

## Reporting

- State whether migration history was repaired or bypassed.
- State whether legacy timestamp behavior was enabled.
- State whether app is HTTP-only or HTTPS-enabled locally.
- State any known raw SQL review gaps.
- Record CPU and RAM observations.
