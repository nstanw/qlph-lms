import { InputGetAllDto } from "../dto/inputGetAllDto";
import { PagedResultTotalDto } from "../dto/pagedResultTotalDto";
import http from "../httpService";
import { ICreateViTrilamViecRequest } from "./dtos/CreateViTrilamViecRequest";
import { IInsertUserIntoViTriLamViecRequest } from "./dtos/InsertUserIntoViTriLamViecRequest";
import { IRemoveUserIntoViTriLamViecRequest } from "./dtos/RemoveUserIntoViTriLamViecRequest";
import { IUpdateViTrilamViecRequest } from "./dtos/UpdateViTrilamViecRequest";
import { ViewNhanVienViTriLamViec } from "./dtos/ViewNhanVienViTriLamViec";
import { ViewViTriLamViec } from "./dtos/ViewViTriLamViec";

class ViTriLamViecService {
    public async getAll(params: InputGetAllDto): Promise<PagedResultTotalDto<ViewViTriLamViec>> {
        const result = await http.get("/api/services/app/ViTriLamViec/GetAll", { params });
        return result.data.result;
    }

    public async get(maViTriLamViec: number): Promise<ViewViTriLamViec> {
        const result = await http.get("/api/services/app/ViTriLamViec/Get", { params: { maViTriLamViec } });
        return result.data.result;
    }

    public async createViTrilamViec(params: ICreateViTrilamViecRequest): Promise<boolean> {
        const result = await http.post("/api/services/app/ViTriLamViec/CreateViTrilamViec", params);
        return result.data.result;
    }

    public async updateViTrilamViec(params: IUpdateViTrilamViecRequest): Promise<boolean> {
        const result = await http.put("/api/services/app/ViTriLamViec/UpdateViTrilamViec", params);
        return result.data.result;
    }

    public async getAllNhanVienOfViTriLamViec(params: InputGetAllDto): Promise<PagedResultTotalDto<ViewNhanVienViTriLamViec>> {
        const result = await http.get("/api/services/app/ViTriLamViec/GetAllNhanVienOfViTriLamViec", { params });
        return result.data.result;
    }

    public async insertUserIntoViTriLamViec(params: IInsertUserIntoViTriLamViecRequest): Promise<boolean> {
        const result = await http.post("/api/services/app/ViTriLamViec/InsertUserIntoViTriLamViec", params);
        return result.data.result;
    }

    public async removeUserIntoViTriLamViec(params: IRemoveUserIntoViTriLamViecRequest): Promise<boolean> {
        const result = await http.delete("/api/services/app/ViTriLamViec/RemoveUserIntoViTriLamViec", { params });
        return result.data.result;
    }
}

export default new ViTriLamViecService();
