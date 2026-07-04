import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import http from "../httpService";
import { KhachHangDto, CreateKhachHangInput } from "./dto/pksDtos";

class PksKhachHangService {
    public async getAll(input: InputGetAllDto): Promise<PagedResultTotalDto<any>> {
        const result = await http.get("api/services/app/KhachHang/GetAll", { params: input });
        return result.data.result;
    }

    public async get(id: number): Promise<KhachHangDto> {
        const result = await http.get("api/services/app/KhachHang/Get", { params: { khachHangId: id } });
        return result.data.result;
    }

    public async getByPhone(phone: string): Promise<KhachHangDto> {
        const result = await http.get("api/services/app/KhachHang/GetByPhone", { params: { phone: phone } });
        return result.data.result;
    }

    public async create(input: CreateKhachHangInput): Promise<KhachHangDto> {
        const result = await http.post("api/services/app/KhachHang/CreateKhachHang", input);
        return result.data.result;
    }

    public async update(input: KhachHangDto): Promise<void> {
        await http.put("api/services/app/KhachHang/UpdateKhachHang", input);
    }
}

export default new PksKhachHangService();
