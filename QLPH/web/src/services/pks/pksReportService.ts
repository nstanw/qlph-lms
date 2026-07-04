import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import http from "../httpService";
import { ViewLichHenTrongNgayDto, ViewHangChoDto, ViewPhieuKhamDayDuDto, ViewHoSoBenhNhanDto } from "./dto/pksDtos";

class PksReportService {
    public async getAllLichHenTrongNgay(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewLichHenTrongNgayDto>> {
        const result = await http.get("api/services/app/Report/GetAllLichHenTrongNgay", { params: input });
        return result.data.result;
    }

    public async getAllHangCho(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewHangChoDto>> {
        const result = await http.get("api/services/app/Report/GetAllHangCho", { params: input });
        return result.data.result;
    }

    public async getPhieuKhamDayDu(phieuKhamId: number): Promise<ViewPhieuKhamDayDuDto> {
        const result = await http.get("api/services/app/Report/GetPhieuKhamDayDu", { params: { phieuKhamId } });
        return result.data.result;
    }

    public async getAllHoSoBenhNhan(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewHoSoBenhNhanDto>> {
        const result = await http.get("api/services/app/Report/GetAllHoSoBenhNhan", { params: input });
        return result.data.result;
    }

    public async getAllThanhToan(input: InputGetAllDto): Promise<PagedResultTotalDto<any>> {
        const result = await http.get("api/services/app/Report/GetAllThanhToan", { params: input });
        return result.data.result;
    }
}

export default new PksReportService();
