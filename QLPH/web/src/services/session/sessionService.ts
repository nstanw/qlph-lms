import http from "../httpService";
import { ChangePasswordDto } from "./dto/ChangePasswordDto";
import { GetCurrentLoginInformations } from "./dto/getCurrentLoginInformations";

class SessionService {
    public async getCurrentLoginInformations(): Promise<GetCurrentLoginInformations> {
        const result = await http.get("api/services/app/Session/GetCurrentLoginInformations", {
            // headers: {
            //     'Abp.TenantId': abp.multiTenancy.getTenantIdCookie(),
            // },
        });

        return result.data.result;
    }

    public async changePassword(input: ChangePasswordDto) {
        const result = await http.post("/api/services/app/User/ChangePassword", input);
        return result.data.result;
    }
}

export default new SessionService();
