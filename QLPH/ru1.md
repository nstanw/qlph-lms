# Lưu ý trong việc đọc các file để đưa vào context 
- Chỉ được đọc và chỉnh sửa các file tôi yêu cầu trong từng lần gửi
- Không được đọc các file nhạy cảm như appsettings.json, appsettings.Staging.json

# Hướng dẫn phát triển dự án SJC SSRM

## Tổng quan kiến trúc
Dự án SJC SSRM bao gồm 3 thành phần chính:
- **API Backend**: ASP.NET Boilerplate tại `aspnet-core`
- **Web Frontend**: ReactJS tại `web` 

## Quy tắc làm việc với 

### Guidelines cơ bản
- **Chỉ được đọc các file được yêu cầu cụ thể** trong từng lần gửi
- Yêu cầu sẽ được phân loại theo 3 loại:
  + 🔧 **API**: Xây dựng backend tại thư mục `api`
  + 🌐 **Web**: Xây dựng frontend tại thư mục `web`

---

## 🔧 API Backend (ASP.NET Boilerplate)

### Cấu trúc dự án
```
├── Core/                 # Interface, Entity, Domain Logic
├── Application/          # Application Service, DTOs
└── EntityFramework/      # Repository, EF DbContext
```

### ⚠️ Quy tắc phát triển API
- **CHỈ ĐƯỢC** thêm code vào `Application` và `Core`
- **KHÔNG ĐƯỢC** sửa đổi `EntityFramework`

### 📋 Định nghĩa Model (Core)

#### Kế thừa Entity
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
    
    // Các thuộc tính khác...
    public int EmployeeId { get; set; } // Khóa ngoại
}
```

#### Các loại Entity kế thừa
- `Entity`: Chỉ có Id
- `AuditedEntity`: Id + CreationTime, CreatorUserId, LastModificationTime, LastModifierUserId
- `FullAuditedEntity`: AuditedEntity + IsDeleted, DeleterUserId, DeletionTime

#### Quy tắc đặt tên
- **Trường khóa chính**: `[NameTable]Id` (VD: `SalaryRecordId`)
- **Khóa ngoại**: Phải có ràng buộc với bảng khác

### 🔨 Application Service

#### Template cơ bản
```csharp
[AbpAuthorize]
public class SalaryRecordAppService : SSRMAppServiceBase, IApplicationService
{
    private readonly IRepository<SalaryRecord> _salaryRecordRepository;

    public SalaryRecordAppService(IRepository<SalaryRecord> salaryRecordRepository)
    {
        _salaryRecordRepository = salaryRecordRepository;
    }
    
    // Lấy object theo Id
    public async Task<SalaryRecord> GetSalaryRecord(int salaryRecordId)
    {
        var salaryRecord = _salaryRecordRepository.FirstOrDefault(d => d.SalaryRecordId == salaryRecordId);
        return salaryRecord;
    }
}
```

#### ⚠️ Lưu ý quan trọng
- **KHÔNG DÙNG**: `_repository.Get(id)`
- **PHẢI DÙNG**: `_repository.FirstOrDefault(d => d.[NameTable]Id == id)`

### 🌐 URL API tự động

#### Quy tắc URL
```
/api/services/{scope}/{service}/{method}
```
- **scope**: `app`
- **service**: Tên class không có hậu tố `AppService`
- **method**: Tên phương thức

#### HTTP Methods tự động
- `Get`, `GetAll`, `Find` → **GET**
- `Create`, `Insert`, `Add` → **POST** 
- `Update`, `Modify` → **PUT**
- `Delete`, `Remove` → **DELETE**
- Khác → **POST** (mặc định)

### 📝 Input DTO cho POST Methods

#### Với Request Body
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

#### Với Parameters
```csharp
public async Task UpdateAmount(int salaryRecordId, decimal amount)
{
    // Logic cập nhật - API nhận parameters
}
```

### 🔧 Domain Service (Manager)

#### Template Manager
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
        // Logic xử lý phức tạp
    }
}
```

#### Khi nào dùng Manager?
- Chức năng sử dụng nhiều lần
- Logic tính toán phức tạp
- Kết nối giữa nhiều entity

---

## 🌐 Web Frontend (ReactJS + Ant Design)

### Cấu trúc dự án
```
├── services/        # API Services
├── scenes/          # Màn hình chính
│   ├── components/  # Component con
│   └── dialog/      # Modal dialogs
```

### 📞 Service Layer

#### Template Service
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

### 🎨 React Components

#### Template Component với MobX
```typescript
import React from 'react';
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

### 📁 Cấu trúc thư mục màn hình
```
scenes/salary/
├── index.tsx           # Màn hình chính
├── components/
│   ├── SalaryForm.tsx  # Form component
│   └── SalaryList.tsx  # List component
└── dialog/
    └── CreateSalaryModal.tsx  # Modal dialog
```

## ✅ Checklist phát triển

### Khi tạo API mới:
- [ ] Tạo Entity kế thừa đúng base class
- [ ] Định nghĩa khóa chính `[NameTable]Id`
- [ ] Tạo AppService kế thừa `SSRMAppServiceBase`
- [ ] Inject Repository trong constructor
- [ ] Sử dụng `FirstOrDefault` thay vì `Get`

### Khi tạo Web mới:
- [ ] Tạo Service tương ứng với AppService
- [ ] Sử dụng `observer` từ mobx-react
- [ ] Import đúng component từ antd
- [ ] Cấu trúc thư mục theo quy tắc

### Khi tạo chức năng mới:
- [ ] Đọc kỹ file tham khảo
- [ ] Tuân thủ naming convention
- [ ] Test API endpoint
- [ ] Kiểm tra UI/UX

---

*Lưu ý: Luôn tham khảo các file mẫu được chỉ định để đảm bảo consistency và best practices.*