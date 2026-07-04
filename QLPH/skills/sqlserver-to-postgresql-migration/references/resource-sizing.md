# Resource Sizing

## What to measure

Measure the web host and PostgreSQL separately.

- CPU percent
- resident memory
- idle after startup
- light API traffic
- short burst traffic if feasible

## Commands

### App process

```bash
ps -p <pid> -o pid,%cpu,%mem,rss,vsz,etime,cmd
```

RSS is the most useful quick memory number. It is in KiB on most Linux systems.

### PostgreSQL container

```bash
docker stats --no-stream
docker exec <container> ps aux
```

## How to interpret

- Idle numbers are useful for minimum viable VPS sizing.
- Light traffic numbers help estimate a small single-tenant deployment.
- Burst numbers help identify whether CPU spikes sharply under API load.

## Recommendation method

Do not recommend a VPS from one raw number. Use headroom.

Minimum practical guidance:

- take observed steady-state RAM
- add room for OS, logs, Docker overhead, and traffic spikes
- avoid CPU saturation from short spikes

## Conservative rule of thumb

For a small .NET + PostgreSQL stack:

- if idle memory is under 1 GiB total, recommend at least 2 GiB only for dev or very light single-user use
- prefer 4 GiB for safer small production use
- prefer 2 vCPU over 1 vCPU if the app does JSON APIs plus a database on the same node

Adjust upward if:

- reporting jobs run locally
- imports or exports are heavy
- multiple worker processes exist
- background jobs are enabled
- many concurrent users are expected
