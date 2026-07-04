import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import http from "../httpService";

class PksThanhToanService {
    public async getAll(input: InputGetAllDto): Promise<PagedResultTotalDto<any>> {
        const result = await http.get("api/services/app/ThanhToan/GetAll", { params: input });
        return result.data.result;
    }

    public async processThanhToan(thanhToanId: number): Promise<void> {
        await http.post("api/services/app/ThanhToan/ProcessThanhToan", { thanhToanId });
    }
}

export default new PksThanhToanService();
