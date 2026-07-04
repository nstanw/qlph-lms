# PostgreSQL Migration Report

## Muc tieu

Chuyen ung dung `PKS` tu SQL Server sang PostgreSQL, dung Docker de chay database, va xac minh host ASP.NET Core hoat dong duoc voi Swagger tren cong `44311`.

## Trang thai hien tai

- Docker da duoc cai va daemon hoat dong.
- PostgreSQL dang chay trong container Docker, port `5432`.
- Ung dung `PKS.Web.Host` da chay duoc voi PostgreSQL.
- Swagger UI truy cap duoc tai `http://localhost:44311/swagger/index.html`.
- API `GET /api/services/app/Session/GetCurrentLoginInformations` tra `200 OK`.

## Qua trinh da thuc hien

1. Cai Docker va xac minh daemon hoat dong.
2. Cai .NET SDK local de co the build va chay solution.
3. Doi provider Entity Framework Core tu SQL Server sang PostgreSQL.
4. Cap nhat connection string cho `PKS.Web.Host` va `PKS.Migrator`.
5. Them Docker va Docker Compose cho PostgreSQL.
6. Cap nhat Dockerfile cua host va migrator de phu hop runtime .NET/ASP.NET.
7. Chuyen cac migration cu sang metadata va type cua Npgsql.
8. Xu ly canh bao `PendingModelChangesWarning`.
9. Xu ly loi seed/startup lien quan `DateTime` bang `Npgsql.EnableLegacyTimestampBehavior`.
10. Tao schema database theo model hien tai va xac minh host startup thanh cong.
11. Dong bo lai URL runtime, vi app thuc te dang nghe `http://localhost:44311` thay vi `https://localhost:44311`.

## Nhung file duoc tac dong chinh

- `aspnet-core/src/PKS.EntityFrameworkCore/EntityFrameworkCore/PKSDbContextConfigurer.cs`
- `aspnet-core/src/PKS.EntityFrameworkCore/PKS.EntityFrameworkCore.csproj`
- `aspnet-core/src/PKS.Web.Host/appsettings.json`
- `aspnet-core/src/PKS.Web.Host/appsettings.Staging.json`
- `aspnet-core/src/PKS.Migrator/appsettings.json`
- `aspnet-core/src/PKS.Web.Host/Startup/Program.cs`
- `aspnet-core/src/PKS.Migrator/Program.cs`
- `aspnet-core/src/PKS.Web.Host/Properties/launchSettings.json`
- `aspnet-core/src/PKS.Web.Host/Dockerfile`
- `aspnet-core/src/PKS.Migrator/Dockerfile`
- `aspnet-core/docker-compose.yml`
- Nhom file migration trong `aspnet-core/src/PKS.EntityFrameworkCore/Migrations/`

## Van de gap phai trong qua trinh migration

### 1. Migration cu mang dau vet SQL Server

Migration lich su su dung metadata va column type cua SQL Server, vi du:

- `datetime2`
- `uniqueidentifier`
- `bit`
- `nvarchar(...)`
- `SqlServer:ValueGenerationStrategy`

PostgreSQL khong chap nhan cac khai bao tren, nen can doi sang:

- `timestamp without time zone`
- `uuid`
- `boolean`
- `character varying(...)` hoac `text`
- `Npgsql:ValueGenerationStrategy`

### 2. Canh bao pending model changes

Sau khi doi provider, EF Core phat hien model hien tai khong con khop voi migration cu. Da tam bo qua canh bao nay de tiep tuc khoi dong va migration trong boi canh project da co lich su migration dai.

Luu y: day la giai phap thuc dung de dua he thong len truoc. Ve lau dai, nen tao bo migration sach cho PostgreSQL.

### 3. DateTime voi Npgsql

Khi seed du lieu, Npgsql bao loi do `DateTime.Kind=Local` khong duoc ghi vao `timestamp with time zone`. Da xu ly bang:

- `AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);`

Luu y: day la giai phap tuong thich. Ve lau dai, nen thong nhat chien luoc xu ly thoi gian:

- dung UTC nhat quan
- hoac map ro rang sang `timestamp without time zone` neu nghiep vu can local time

### 4. URL runtime va URL launch bi lech

Day la ly do truc tiep khien truy cap `44311` de bi nham.

- `launchSettings.json` dang mo `https://localhost:44311/`
- nhung `Kestrel` trong `appsettings.json` lai nghe `http://localhost:44311/`

Ket qua:

- vao `https://localhost:44311` se that bai
- vao `http://localhost:44311` moi dung

Da doi cau hinh launch ve `http://localhost:44311/` de khop voi runtime hien tai.

## Khac nhau giua SQL Server va PostgreSQL trong project nay

### 1. Kieu du lieu

SQL Server va PostgreSQL khac nhau ro o mapping kieu du lieu:

- `nvarchar(max)` vs `text`
- `nvarchar(255)` vs `character varying(255)`
- `bit` vs `boolean`
- `datetime2` vs `timestamp without time zone`
- `uniqueidentifier` vs `uuid`

Khi migration cu viet type string tay, su khac nhau nay gay vo migration ngay.

### 2. Identity/auto increment

SQL Server dung:

- `SqlServerValueGenerationStrategy.IdentityColumn`

PostgreSQL voi Npgsql dung:

- `NpgsqlValueGenerationStrategy.IdentityByDefaultColumn`

Neu bo sot doi metadata nay, migration se loi hoac sinh schema sai.

### 3. Xu ly DateTime

PostgreSQL qua Npgsql nghiem ngat hon SQL Server voi `DateTime.Kind`. Du lieu seed hoac entity neu khong thong nhat UTC/local se de vo startup hoac save.

### 4. Cu phap SQL va ham database

Neu project co raw SQL, function, stored procedure, view, hoac script DB viet rieng cho SQL Server, can review lai tung phan. Trong dot nay, phan EF model la trong tam, nhung day van la rui ro can luu y.

### 5. Case sensitivity va ten dinh danh

PostgreSQL nhay cam hon voi quoting va lowercase naming. Neu sau nay them raw SQL, can can than voi ten bang/cot va dau nhay kep.

## Luu y van hanh

- Dung URL nay de truy cap local:
  - `http://localhost:44311/swagger/index.html`
- Khong dung `https://localhost:44311` tru khi cau hinh lai HTTPS va certificate day du.
- Neu chay bang `dotnet run`, hay chay trong:
  - `aspnet-core/src/PKS.Web.Host`
- PostgreSQL local hien tai dang dung:
  - host: `localhost`
  - port: `5432`
  - database: `PKSDB`
  - username: `postgres`
  - password: `postgres`

## Kien nghi tiep theo

1. Tao bo migration PostgreSQL sach thay vi tiep tuc dua tren migration SQL Server da chinh sua nhieu lan.
2. Chuan hoa toan bo `DateTime` theo UTC hoac quy tac nhat quan cho domain.
3. Review nhung cho dung raw SQL, view, report query, va script deploy neu co.
4. Neu can HTTPS local, cau hinh lai Kestrel certificate thay vi de launch profile tro sang HTTPS nhung runtime chi mo HTTP.

## Cach kiem tra nhanh

```bash
curl http://localhost:44311/swagger/index.html
curl http://localhost:44311/swagger/v1/swagger.json
curl http://localhost:44311/api/services/app/Session/GetCurrentLoginInformations
```

Neu ca 3 lenh tren tra ket qua hop le, host dang len va ket noi PostgreSQL thanh cong.
