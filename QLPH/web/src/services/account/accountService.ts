import http from "../httpService";
import { IsTenantAvaibleInput } from "./dto/isTenantAvailableInput";
import IsTenantAvaibleOutput from "./dto/isTenantAvailableOutput";
import { RegisterInput } from "./dto/registerInput";
import { RegisterOutput } from "./dto/registerOutput";

class AccountService {
    public async isTenantAvailable(isTenantAvaibleInput: IsTenantAvaibleInput): Promise<IsTenantAvaibleOutput> {
        const result = await http.post("api/services/app/Account/IsTenantAvailable", isTenantAvaibleInput);
        return result.data.result;
    }

    public async register(registerInput: RegisterInput): Promise<RegisterOutput> {
        const result = await http.post("api/services/app/Account/Register", registerInput);
        return result.data.result;
    }
}

export default new AccountService();
