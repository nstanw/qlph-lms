import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import http from "../httpService";
import { DichVuDto, CreateDichVuInput } from "./dto/pksDtos";

class PksDichVuService {
    public async getAll(input: InputGetAllDto): Promise<PagedResultTotalDto<any>> {
        const result = await http.get("api/services/app/DichVu/GetAll", { params: input });
        return result.data.result;
    }

    public async get(id: number): Promise<DichVuDto> {
        const result = await http.get("api/services/app/DichVu/Get", { params: { dichVuId: id } });
        return result.data.result;
    }

    public async create(input: CreateDichVuInput): Promise<void> {
        await http.post("api/services/app/DichVu/Create", input);
    }

    public async update(input: DichVuDto): Promise<void> {
        await http.put("api/services/app/DichVu/Update", input);
    }

    public async delete(id: number): Promise<void> {
        await http.delete("api/services/app/DichVu/Delete", { params: { dichVuId: id } });
    }
}

export default new PksDichVuService();
