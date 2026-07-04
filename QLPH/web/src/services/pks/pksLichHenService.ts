import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import http from "../httpService";
import { LichHenDto, CreateLichHenInput } from "./dto/pksDtos";

class PksLichHenService {
    public async getAll(input: InputGetAllDto): Promise<PagedResultTotalDto<any>> {
        const result = await http.get("api/services/app/LichHen/GetAll", { params: input });
        return result.data.result;
    }

    public async create(input: CreateLichHenInput): Promise<void> {
        await http.post("api/services/app/LichHen/Create", input);
    }

    public async checkIn(lichHenId: number): Promise<void> {
        await http.post("api/services/app/LichHen/CheckIn", null, { params: { lichHenId } });
    }

    public async cancel(lichHenId: number): Promise<void> {
        await http.post("api/services/app/LichHen/Cancel", null, { params: { lichHenId } });
    }

    public async getDetail(lichHenId: number): Promise<LichHenDto> {
        const result = await http.get("api/services/app/LichHen/GetDetail", { params: { lichHenId } });
        return result.data.result;
    }

    public async updateNhacHen(input: { lichHenId: number, ttnh: string, ghiChuNhacHen: string }): Promise<void> {
        await http.put("api/services/app/LichHen/UpdateNhacHen", input);
    }
}

export default new PksLichHenService();
