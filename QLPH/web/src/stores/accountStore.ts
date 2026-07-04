import { makeAutoObservable, runInAction } from "mobx";

import IsTenantAvaibleOutput from "../services/account/dto/isTenantAvailableOutput";
import accountService from "../services/account/accountService";

class AccountStore {
    constructor() {
        makeAutoObservable(this);
    }
    tenant: IsTenantAvaibleOutput = new IsTenantAvaibleOutput();

    public isTenantAvailable = async (tenancyName: string) => {
        runInAction(async () => {
            this.tenant = await accountService.isTenantAvailable({ tenancyName: tenancyName });
        });
    };
}

export default AccountStore;
