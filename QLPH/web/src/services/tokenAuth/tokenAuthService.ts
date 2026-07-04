import http from "../httpService";
import { AuthenticationModel } from "./dto/authenticationModel";
import { AuthenticationResultModel } from "./dto/authenticationResultModel";

class TokenAuthService {
    public async authenticate(authenticationInput: AuthenticationModel): Promise<AuthenticationResultModel> {
        const result = await http.post("api/TokenAuth/Authenticate", authenticationInput);
        return result.data.result;
    }
    public async Logout(accessToken: string): Promise<AuthenticationResultModel> {
        const result = await http.get("api/TokenAuth/Logout", { params: { accessToken: accessToken } });
        return result.data.result;
    }
}

export default new TokenAuthService();
