import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import http from "../httpService";
import { CreatePhieuKhamInput, CreateChiSoSinhHieuInput } from "./dto/pksDtos";

class PksPhieuKhamService {
    // Phiếu khám
    public async getAll(input: InputGetAllDto): Promise<PagedResultTotalDto<any>> {
        const result = await http.get("api/services/app/PhieuKham/GetAll", { params: input });
        return result.data.result;
    }

    public async createPhieuKham(input: CreatePhieuKhamInput): Promise<void> {
        await http.post("api/services/app/PhieuKham/Create", input);
    }

    // Chỉ số sinh hiệu
    public async createChiSo(input: CreateChiSoSinhHieuInput): Promise<void> {
        await http.post("api/services/app/ChiSoSinhHieu/Create", input);
    }
}

export default new PksPhieuKhamService();
