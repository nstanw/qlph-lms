import { InputGetAllDto } from "../dto/inputGetAllDto";
import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import http from "../httpService";
import { PhongBanDto } from "./dto/phongBanDto";

class KiemKeKhoService {
    public async getAll(input: InputGetAllDto): Promise<PagedResultTotalDto<PhongBanDto>> {
        const result = await http.get("api/services/app/PhongBan/GetAll", { params: input });
        return result.data.result;
    }
}
export default new KiemKeKhoService();
