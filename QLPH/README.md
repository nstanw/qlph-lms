# PKS - Hướng dẫn phát triển dự án

## Mục lục
- [Tổng quan](#tổng-quan)
- [Kiến trúc dự án](#kiến-trúc-dự-án)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [API Backend](#-api-backend-aspnet-boilerplate)
- [Web Frontend](#-web-frontend-reactjs--ant-design)
- [Quy tắc phát triển](#quy-tắc-phát-triển)
- [Checklist phát triển](#-checklist-phát-triển)

---

## Tổng quan

Dự án **PKS** gồm 2 thành phần chính:

| Thành phần | Công nghệ | Thư mục |
|---|---|---|
| API Backend | ASP.NET Boilerplate (.NET) | `aspnet-core/` |
| Web Frontend | ReactJS + Vite + Ant Design + MobX | `web/` |

---

## Kiến trúc dự án

```
PKS/
├── aspnet-core/          # Backend API
│   └── src/
│       ├── PKS.Core/              # Entity, Interface, Domain Logic
│       ├── PKS.Application/       # Application Service, DTOs
│       ├── PKS.EntityFrameworkCore/  # Repository, EF DbContext (KHÔNG ĐƯỢC SỬA)
│       ├── PKS.Web.Core/          # Web Core config
│       ├── PKS.Web.Host/          # Host API
│       └── PKS.Migrator/          # Database migration
│
└── web/                  # Frontend
    └── src/
        ├── services/     # Gọi API (tương ứng với AppService backend)
        ├── scenes/       # Các màn hình chính
        ├── stores/       # MobX stores (quản lý state)
        ├── models/       # TypeScript interfaces/models
        ├── components/   # Components dùng chung
        ├── helpers/      # Store provider, custom hooks
        ├── hooks/        # React hooks
        ├── utils/        # Hàm tiện ích, formatter, constants
        ├── styles/       # CSS/Less styles
        └── images/       # Hình ảnh
```

---

## 🔧 API Backend (ASP.NET Boilerplate)

### Quy tắc quan trọng
- **CHỈ ĐƯỢC** thêm/sửa code trong `PKS.Core` và `PKS.Application`
- **KHÔNG ĐƯỢC** sửa đổi `PKS.EntityFrameworkCore`

### Định nghĩa Entity (trong PKS.Core)

Entity phải kế thừa một trong các base class sau:

| Base class | Bao gồm |
|---|---|
| `Entity` | Chỉ có `Id` |
| `AuditedEntity` | `Id`, `CreationTime`, `CreatorUserId`, `LastModificationTime`, `LastModifierUserId` |
| `FullAuditedEntity` | Tất cả của `AuditedEntity` + `IsDeleted`, `DeleterUserId`, `DeletionTime` |

#### Mẫu Entity

```csharp
public class SalaryRecord : FullAuditedEntity
{
    [Key]
    public int SalaryRecordId { get; set; }

    [NotMapped]
    public override int Id
    {
        get { return SalaryRecordId; }
        set { /* nothing */ }
    }

    // Các thuộc tính khác
    public int EmployeeId { get; set; }
}
```

**Quy tắc đặt tên:**
- Khóa chính: `[TênBảng]Id` (VD: `SalaryRecordId`)
- Khóa ngoại: phải ràng buộc với bảng liên quan

### Application Service (trong PKS.Application)

Mọi AppService kế thừa `PKSAppServiceBase`.

```csharp
[AbpAuthorize]
public class SalaryRecordAppService : PKSAppServiceBase, IApplicationService
{
    private readonly IRepository<SalaryRecord> _salaryRecordRepository;

    public SalaryRecordAppService(IRepository<SalaryRecord> salaryRecordRepository)
    {
        _salaryRecordRepository = salaryRecordRepository;
    }

    public async Task<SalaryRecord> GetSalaryRecord(int salaryRecordId)
    {
        var salaryRecord = _salaryRecordRepository.FirstOrDefault(d => d.SalaryRecordId == salaryRecordId);
        return salaryRecord;
    }
}
```

> ⚠️ **KHÔNG DÙNG** `_repository.Get(id)` hay `GetAsync(id)`
> **PHẢI DÙNG** `_repository.FirstOrDefault(d => d.[TênBảng]Id == id)`

### URL API tự động

ABP tự sinh URL theo quy tắc:

```
/api/services/app/{TênService}/{TênMethod}
```

- `{TênService}`: tên class bỏ hậu tố `AppService` (VD: `SalaryRecordAppService` → `SalaryRecord`)
- `{TênMethod}`: tên phương thức

**HTTP Method tự động:**

| Prefix tên method | HTTP Method |
|---|---|
| `Get`, `GetAll`, `Find` | GET |
| `Create`, `Insert`, `Add` | POST |
| `Update`, `Modify` | PUT |
| `Delete`, `Remove` | DELETE |
| Khác | POST (mặc định) |

### Input DTO cho POST

```csharp
public class CreateSalaryRecordInput
{
    public int EmployeeId { get; set; }
    public decimal Amount { get; set; }
}

public async Task CreateSalaryRecord(CreateSalaryRecordInput input)
{
    // Logic tạo mới
}
```

### Domain Service (Manager)

Dùng khi logic phức tạp hoặc cần tái sử dụng ở nhiều nơi:

```csharp
public class SalaryManager : DomainService, ITransientDependency
{
    private readonly IRepository<SalaryRecord> _salaryRecordRepository;

    public SalaryManager(IRepository<SalaryRecord> salaryRecordRepository)
    {
        _salaryRecordRepository = salaryRecordRepository;
    }

    public void ProcessSalary(SalaryRecord record)
    {
        // Logic xử lý
    }
}
```

---

## 🌐 Web Frontend (ReactJS + Ant Design)

### Tech stack
- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Ant Design 5** (UI components)
- **MobX** (state management)
- **Axios** (HTTP client)
- **React Router v6** (routing)
- **Day.js** (xử lý ngày tháng)
- **OpenLayers** (bản đồ)

### Cấu trúc thư mục một màn hình

```
scenes/KhachHangs/
├── index.tsx              # Màn hình chính
├── components/
│   ├── KhachHangForm.tsx  # Form component
│   └── KhachHangList.tsx  # List/Table component
└── dialog/
    └── CreateKhachHangModal.tsx  # Modal dialog
```

### Service Layer

Mỗi service tương ứng với một AppService ở backend, đặt trong `web/src/services/`.

```typescript
import { EntityDto } from 'services/dto/entityDto';

export interface SalaryRecord extends EntityDto {
    salaryRecordId: number;
    employeeId: number;
    amount: number;
}

class SalaryService {
    private baseUrl = '/api/services/app/SalaryRecord';

    public async getAll(): Promise<SalaryRecord[]> {
        const response = await fetch(`${this.baseUrl}/GetAll`);
        return response.json();
    }

    public async create(input: CreateSalaryRecordInput): Promise<void> {
        await fetch(`${this.baseUrl}/Create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input)
        });
    }
}

export default new SalaryService();
```

### React Component với MobX

```typescript
import React, { useState, useEffect } from 'react';
import { observer } from 'mobx-react';
import { Table, Button } from 'antd';

const SalaryRecordList: React.FC = observer(() => {
    const [records, setRecords] = useState<SalaryRecord[]>([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await salaryService.getAll();
        setRecords(data);
    };

    return (
        <div>
            <Table dataSource={records} />
        </div>
    );
});

export default SalaryRecordList;
```

### Store (MobX)

Các store đặt trong `web/src/stores/`, quản lý state toàn cục cho từng module.

---

## Quy tắc phát triển

### Quy tắc chung
1. **Không dùng** `GetAsync`, `Get(id)` → dùng `FirstOrDefault`
2. **Không dùng** `await Task` trực tiếp khi không cần thiết
3. Đọc code hiện có trong dự án trước khi viết mới, **bám sát pattern đã có**
4. Không tự thêm code ngoài yêu cầu

### Quy tắc Backend
- Chỉ thêm code vào `PKS.Core` và `PKS.Application`
- Entity kế thừa đúng base class (`Entity`, `AuditedEntity`, `FullAuditedEntity`)
- Khóa chính đặt tên `[TênBảng]Id`
- AppService kế thừa `PKSAppServiceBase`
- Repository inject qua constructor

### Quy tắc Frontend
- Service tương ứng 1:1 với AppService backend
- Component sử dụng `observer` từ `mobx-react`
- UI dùng component từ `antd`
- Cấu trúc thư mục theo pattern: `scenes/{TênModule}/`

---

## ✅ Checklist phát triển

### Khi tạo API mới
- [ ] Tạo Entity trong `PKS.Core` kế thừa đúng base class
- [ ] Khóa chính đặt tên `[TênBảng]Id`
- [ ] Tạo AppService trong `PKS.Application` kế thừa `PKSAppServiceBase`
- [ ] Inject Repository qua constructor
- [ ] Sử dụng `FirstOrDefault` thay vì `Get`

### Khi tạo màn hình Web mới
- [ ] Tạo Service trong `web/src/services/`
- [ ] Tạo Store trong `web/src/stores/` (nếu cần)
- [ ] Tạo Model/Interface trong `web/src/models/`
- [ ] Tạo Scene trong `web/src/scenes/` theo cấu trúc chuẩn
- [ ] Sử dụng `observer` từ `mobx-react`
- [ ] Import component từ `antd`

### Khi tạo chức năng mới
- [ ] Đọc kỹ file tham khảo có sẵn trong dự án
- [ ] Tuân thủ naming convention
- [ ] Kiểm tra API endpoint hoạt động đúng
- [ ] Kiểm tra UI/UX