import { makeAutoObservable, runInAction } from "mobx";
import abpUserConfigurationService from "../services/abpUserConfigurationService";
import { GetCurrentLoginInformations } from "../services/session/dto/getCurrentLoginInformations";
import sessionService from "../services/session/sessionService";

class SessionStore {
    constructor() {
        makeAutoObservable(this); // Không cần dùng decorators
    }
    currentLogin: GetCurrentLoginInformations = new GetCurrentLoginInformations();
    // currentLogin: GetCurrentLoginInformations = new GetCurrentLoginInformations();
    allPermissions: string = "";
    grantedPermissions: string = "";
    title: string = "";
    subTitle: string = "";
    reLoad: boolean = true;
    isLoading: boolean = true;

    setTitle(newTitle: string) {
        this.title = newTitle;
    }

    setSubTitle(subTitle: string) {
        this.subTitle = subTitle;
    }

    setAllPermissions(Permissions: string) {
        this.allPermissions = Permissions;
    }

    setGrantedPermissions(Permissions: string) {
        this.grantedPermissions = Permissions;
    }

    async getCurrentLoginInformations() {
        const result = await sessionService.getCurrentLoginInformations();
        runInAction(() => {
            this.currentLogin = result;
        });
    }

    async getAllAbpUserConfigurationService() {
        this.isLoading = true;
        const result = await abpUserConfigurationService.getAll();
        if (result.auth == null) return;
        this.allPermissions = result.auth.allPermissions;
        this.grantedPermissions = result.auth.grantedPermissions;
        runInAction(() => {
            this.allPermissions = result.auth.allPermissions;
            this.grantedPermissions = result.auth.grantedPermissions;
            this.isLoading = false;
        });
        window.localStorage.setItem("allPermissions", JSON.stringify(result.auth.allPermissions));
        window.localStorage.setItem("grantedPermissions", JSON.stringify(result.auth.grantedPermissions));
    }
}

export default SessionStore;
