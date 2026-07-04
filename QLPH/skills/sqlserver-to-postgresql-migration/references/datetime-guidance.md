# DateTime Guidance

## Core rule

Do not treat SQL Server `DateTime` behavior as equivalent to Npgsql `DateTime` behavior.

## Risks

- seed code using `DateTime.Now`
- domain entities mixing local and UTC times
- `timestamp with time zone` writes from local-kind `DateTime`
- API payloads that assume implicit local time

## Short-term compatibility

Use:

```csharp
AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);
```

only when legacy behavior blocks startup or save operations.

## Long-term cleanup options

- Normalize all persisted instants to UTC.
- Use `DateTimeOffset` where offset semantics matter.
- Map local business dates/times to `timestamp without time zone` only when that is the intended meaning.
- Replace `DateTime.Now` with `DateTime.UtcNow` if the domain really needs instants rather than local wall-clock time.

## Validation

- Run seed/startup code.
- Save an entity with date fields.
- Read it back through the API.
- Check for serialization drift or off-by-timezone behavior.
