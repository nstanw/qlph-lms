import { EntityDto } from "../dto/entityDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import http from "../httpService";
import { NhanVienDto } from "./dto/nhanVienDto";
import { NhanVienDto1 } from "./dto/nhanVienDto1";
import { ResetPasswordNhanVienInput } from "./dto/ResetPasswordNhanVienInput";
import { UpdateInfoNhanVienInput } from "./dto/UpdateInfoNhanVienInput";
import { UpdateKhaiBaoDiLamInput } from "./dto/UpdateKhaiBaoDiLamInput";
import { UpdateRoleOfUserInput } from "./dto/UpdateRoleOfUserInput";
import { UpdateThoiGianKetThucLamViecInput } from "./dto/UpdateThoiGianKetThucLamViecInput";
import { ViewNhanVien } from "./dto/ViewNhanVien";
import { ViewNhanVienOfCongViec } from "./dto/ViewNhanVienOfCongViec";

class NhanVienService {
    public async get(entityDto: EntityDto): Promise<ViewNhanVien> {
        const result = await http.get("api/services/app/NhanVien/Get", { params: entityDto });
        return result.data.result;
    }

    public async getRoles(userId: number): Promise<string[]> {
        const result = await http.get("api/services/app/NhanVien/GetRoleNames", { params: { userId: userId } });
        return result.data.result;
    }

    public async getAllViewNhanVienOfCongViec(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewNhanVienOfCongViec>> {
        const result = await http.get("api/services/app/NhanVien/GetAllViewNhanVienOfCongViec", { params: input });
        return result.data.result;
    }
    public async getAllViewNhanVienOfCongViecV2(macv, mapb, q): Promise<PagedResultTotalDto<NhanVienDto>> {
        const result = await http.get("api/services/app/NhanVien/GetAllViewNhanVienOfCongViecV2", { params: { macv: macv, mapb: mapb, q: q } });
        return result.data.result;
    }

    public async getAllViewNhanVien(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewNhanVien>> {
        const result = await http.get("api/services/app/NhanVien/GetAllViewNhanVien", { params: input });
        return result.data.result;
    }

    public async getAllNhanVienDuPhong(): Promise<PagedResultTotalDto<NhanVienDto>> {
        const result = await http.get("api/services/app/NhanVien/GetAllViewNhanVienDuPhong");
        return result.data.result;
    }

    public async getAllNhanVienChuaXacNhan(input: InputGetAllDto): Promise<PagedResultTotalDto<NhanVienDto1>> {
        const result = await http.get("api/services/app/NgayLamViec/GetAllNhanVienChuaXacNhan", { params: input });
        return result.data.result;
    }

    public async updateThoiGianKetThucLamViec(input: UpdateThoiGianKetThucLamViecInput): Promise<boolean> {
        const result = await http.put("api/services/app/NhanVien/UpdateThoiGianKetThucLamViec", input);
        return result.data.result;
    }

    public async updateKhaiBaoDiLam(input: UpdateKhaiBaoDiLamInput): Promise<boolean> {
        const result = await http.put("api/services/app/NhanVien/UpdateKhaiBaoDiLam", input);
        return result.data.result;
    }

    public async updateRoleOfUser(input: UpdateRoleOfUserInput): Promise<boolean> {
        const result = await http.put("api/services/app/NhanVien/UpdateRoleOfUser", input);
        return result.data.result;
    }

    public async updateInfoNhanVien(input: UpdateInfoNhanVienInput): Promise<boolean> {
        const result = await http.put("api/services/app/NhanVien/UpdateInfoNhanVien", input);
        return result.data.result;
    }

    public async resetPassword(input: ResetPasswordNhanVienInput): Promise<boolean> {
        const result = await http.post("api/services/app/NhanVien/ResetPassword", input);
        return result.data.result;
    }
}

export default new NhanVienService();
