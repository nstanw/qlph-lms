import { makeAutoObservable, runInAction } from "mobx";
import LoginModel from "../models/Login/loginModel";
import tokenAuthService from "../services/tokenAuth/tokenAuthService";
class AuthenticationStore {
    constructor() {
        makeAutoObservable(this); // Không cần dùng decorators
    }
    loginModel: LoginModel = new LoginModel();
    token: string = "";
    allPermissions: string = "";

    setToken(token: string) {
        this.token = token;
    }

    public async login(model: LoginModel) {
        const result = await tokenAuthService.authenticate({
            userNameOrEmailAddress: model.userNameOrEmailAddress,
            password: model.password,
            rememberClient: model.rememberMe,
            exten: model.exten,
            typeDevice: "WEB",
        });
        runInAction(() => {
            this.token = result.accessToken;
        });
        window.localStorage.setItem("accessToken", result.accessToken);
    }

    logout() {
        localStorage.clear();
        sessionStorage.clear();
        runInAction(() => {
            this.token = "";
        });
        window.localStorage.setItem("accessToken", "");
    }
}
export default AuthenticationStore;
