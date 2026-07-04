# VPS Sizing Report

## Pham vi do

Do tren may local sau khi:

- PostgreSQL chay trong Docker
- `PKS.Web.Host` chay local
- Swagger va API da xac minh hoat dong

API duoc dung de test:

- `GET /api/services/app/Session/GetCurrentLoginInformations`

## So lieu quan sat

### App .NET

PID runtime:

- `74569`

So lieu tu `ps`:

- CPU trung binh tich luy tu luc start: `11.8%`
- RSS: `308328 KiB` ~ `301 MB`
- VSZ: rat lon, khong huu ich cho sizing thuc te

So lieu tu `top` tai luc nhan mau idle:

- CPU snapshot: `0.0%`
- RES: `308328 KiB` ~ `301 MB`

Nhan xet:

- App sau startup on dinh quanh `280 MB` den `308 MB` RSS.
- CPU idle rat thap.
- CPU `%` trong `ps` la so trung binh tich luy tu luc process start, khong phai spike hien tai.

### PostgreSQL Docker

So lieu tu `docker stats --no-stream`:

- Memory: `40.31 MiB` den `41.18 MiB`
- CPU snapshot: dao dong `0.00%` den `18.56%`

Nhan xet:

- RAM cua Postgres trong bai do nay rat nhe, khoang `40 MB`.
- CPU snapshot cua `docker stats` la anh chup ngan, de dao dong manh va khong nen doc nhu muc su dung on dinh.

### Load nhe

Da chay:

- 20 request serial
- 200 request serial
- 400 request concurrent nhe bang `xargs -P 20`

Sau cac dot test:

- app van phuc vu request thanh cong
- RSS cua app tang nhe len khoang `301 MB`
- Postgres RAM gan nhu khong doi dang ke

## Tong tai nguyen stack quan sat

Baseline nhin theo RSS/snapshot:

- App .NET: ~ `300 MB`
- PostgreSQL: ~ `40 MB`
- Tong stack truc tiep: ~ `340 MB`

Can cong them:

- OS
- Docker daemon
- file cache
- log
- dotnet heap growth theo tai
- spikes luc seed, migration, background job, report, export

## De xuat VPS

### Muc toi thieu de chay duoc

- `1 vCPU`
- `2 GB RAM`

Chi phu hop khi:

- moi truong dev
- demo nho
- it request
- khong chay them report/background jobs nang

### Muc toi thieu nen dung cho production nho

- `2 vCPU`
- `4 GB RAM`

Day la muc toi thieu hop ly hon vi:

- .NET API va PostgreSQL chay cung may
- co du headroom cho spikes
- de tranh app bi ep bo nho khi co them cache, log, query nang, hoac request dong thoi

### Neu co report, import/export, hoac nhieu user hon

- `2-4 vCPU`
- `8 GB RAM`

Nen chon muc nay neu:

- co SSRS/reporting tuong tac
- co background jobs
- co truy van lon
- du kien nhieu nguoi dung dong thoi

## Luu y khi chon VPS

1. So lieu nay la local quick measurement, khong phai stress test chuan.
2. Chua do duoc traffic thuc te cua nguoi dung.
3. Chua tinh tac dong cua frontend, reverse proxy, monitoring, backup agent.
4. Neu VPS chay ca app, db, nginx, va cong cu quan tri, khong nen chon 2 GB RAM cho production lau dai.
5. Neu muon sizing chac hon, nen benchmark voi request pattern gan san xuat.

## Kien nghi chot

Neu ban muon mot cau hinh an toan de bat dau:

- **2 vCPU / 4 GB RAM / 40+ GB SSD**

Neu muon tiet kiem de dev/test:

- **1 vCPU / 2 GB RAM**

Neu du kien tang tai hoac co report/background task:

- **4 vCPU / 8 GB RAM**
