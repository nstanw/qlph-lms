import { EntityDto } from "../../services/dto/entityDto";
import { PagedResultDto } from "../../services/dto/pagedResultDto";
import { InputGetAllDto } from "../dto/inputGetAllDto";
import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import http from "../httpService";
import { ViewNhanVien } from "../nhanViens/dto/ViewNhanVien";
import { ChangeLanguagaInput } from "./dto/changeLanguageInput";
import { changePasswordOfUserInput } from "./dto/changePasswordOfUserInput";
import { ChucVuDto } from "./dto/chucVuDto";
import { createChucVuInput } from "./dto/createChucVuInput";
import { CreateOrUpdateUserInput } from "./dto/createOrUpdateUserInput";
import { GetAllUserOutput } from "./dto/getAllUserOutput";
import { PagedUserResultRequestDto } from "./dto/PagedUserResultRequestDto";
import { ResetPasswordInput } from "./dto/ResetPasswordInput";
import { updateChucVuInput } from "./dto/updateChucVuInput";
import { updateCongViecOfUser } from "./dto/updateCongViecOfUser";
import { UpdateUserInput } from "./dto/updateUserInput";
import { ViewNhanVienChucVu } from "./dto/ViewNhanVienChucVu";

class UserService {
    // public async needsPasswordChange(): Promise<boolean> {
    //     const result = await http.get("/api/services/app/User/NeedsPasswordChange");
    //     return result.data.result;
    // }

    public async create(createUserInput: CreateOrUpdateUserInput) {
        const result = await http.post("api/services/app/User/Create", createUserInput);
        return result.data.result;
    }

    public async update(updateUserInput: UpdateUserInput) {
        const result = await http.put("api/services/app/User/Update", updateUserInput);
        return result.data.result;
    }

    public async delete(entityDto: EntityDto) {
        const result = await http.delete("api/services/app/User/Delete", { params: entityDto });
        return result.data;
    }

    public async getRoles() {
        const result = await http.get("api/services/app/User/GetRoles");
        return result.data.result.items;
    }

    public async changeLanguage(changeLanguageInput: ChangeLanguagaInput) {
        const result = await http.post("api/services/app/User/ChangeLanguage", changeLanguageInput);
        return result.data.items;
    }

    public async get(entityDto: EntityDto): Promise<CreateOrUpdateUserInput> {
        const result = await http.get("api/services/app/User/Get", { params: entityDto });
        return result.data.result;
    }

    public async getAll(pagedFilterAndSortedRequest: PagedUserResultRequestDto): Promise<PagedResultDto<GetAllUserOutput>> {
        const result = await http.get("api/services/app/User/GetAll", { params: pagedFilterAndSortedRequest });
        return result.data.result;
    }

    public async getCurrentUserLogin(): Promise<ViewNhanVien> {
        const result = await http.get("/api/services/app/User/GetCurrentUserLogin");
        return result.data.result;
    }

    public async getAllCongViecForEdit(input) {
        const result = await http.get("/api/services/app/CongViec/GetAll", { params: input });
        return result.data.result;
    }
    public async getCongViecOfNhanVien(MaNhanVien: string) {
        const result = await http.get("/api/services/app/NhanVien/getCongViecOfNhanVien", { params: { MaNhanVien: MaNhanVien } });
        return result.data.result;
    }
    public async updateCongViecOfNhanVien(input: updateCongViecOfUser) {
        const result = await http.put("/api/services/app/NhanVien/updateCongViecOfNhanVien", input);
        return result.data.result;
    }

    public async changePassword(input: changePasswordOfUserInput) {
        const result = await http.post("/api/services/app/User/ChangePassword", input);
        return result.data.result;
    }
    public async resetPassword(input: ResetPasswordInput) {
        const result = await http.post("/api/services/app/User/ResetPassword", input);
        return result.data.result;
    }
    //Chức vụ
    public async getAllChucVu(input: InputGetAllDto): Promise<PagedResultTotalDto<ChucVuDto>> {
        const result = await http.get("/api/services/app/ChucVu/GetAll", { params: input });
        return result.data.result;
    }
    public async getChucVuSelect(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewNhanVienChucVu>> {
        const result = await http.get("/api/services/app/ChucVu/GetChucVuSelect", { params: input });
        return result.data.result;
    }

    public async createChucVu(input: createChucVuInput) {
        const result = await http.post("/api/services/app/ChucVu/Create", input);
        return result.data.result;
    }
    public async updateChucVu(input: updateChucVuInput) {
        const result = await http.put("/api/services/app/ChucVu/Update", input);
        return result.data.result;
    }
    public async deleteChucVu(id: string) {
        const result = await http.delete("/api/services/app/ChucVu/delete", { params: { id: id } });
        return result.data;
    }
    //nhân viên chức vụ
    public async addNhanVien(MACHUCVU: string, maNhanVien: string, maPhongBan: string) {
        const result = await http.post("/api/services/app/ChucVu/AddNhanVien", null, {
            params: { MACHUCVU: MACHUCVU, maNhanVien: maNhanVien, maPhongBan: maPhongBan },
        });
        return result.data.result;
    }
    public async deleteNhanVien(id: number) {
        const result = await http.delete("/api/services/app/ChucVu/DeleteNhanVien", { params: { id: id } });
        return result.data.result;
    }
    public async getAllViewNhanVienOfChucVu(input: InputGetAllDto): Promise<PagedResultTotalDto<ViewNhanVienChucVu>> {
        const result = await http.get("/api/services/app/ChucVu/GetAllViewNhanVienOfChucVu", { params: input });
        return result.data.result;
    }
    public async moKhoaDangNhapThietBi(maNhanVien: string): Promise<PagedResultTotalDto<ViewNhanVienChucVu>> {
        const result = await http.post("/api/services/app/User/MoKhoaDangNhapThietBi", null, { params: { maNhanVien: maNhanVien } });
        return result.data.result;
    }
}

export default new UserService();
