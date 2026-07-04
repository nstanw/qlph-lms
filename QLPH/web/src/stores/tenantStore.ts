import { makeAutoObservable, runInAction } from "mobx";
import TenantModel from "../models/Tenants/TenantModel";
import { EntityDto } from "../services/dto/entityDto";
import { PagedResultDto } from "../services/dto/pagedResultDto";
import CreateTenantInput from "../services/tenant/dto/createTenantInput";
import { GetAllTenantOutput } from "../services/tenant/dto/getAllTenantOutput";
import { PagedTenantResultRequestDto } from "../services/tenant/dto/PagedTenantResultRequestDto";
import UpdateTenantInput from "../services/tenant/dto/updateTenantInput";
import tenantService from "../services/tenant/tenantService";

class TenantStore {
    constructor() {
        makeAutoObservable(this);
    }
    tenants!: PagedResultDto<GetAllTenantOutput>;
    tenantModel: TenantModel = new TenantModel();

    async create(createTenantInput: CreateTenantInput) {
        await tenantService.create(createTenantInput);
    }

    async createTenant() {
        runInAction(() => {
            this.tenantModel = {
                id: 0,
                isActive: true,
                name: "",
                tenancyName: "",
            };
        });
    }

    async update(updateTenantInput: UpdateTenantInput) {
        const result = await tenantService.update(updateTenantInput);

        runInAction(() => {
            this.tenants.items = this.tenants.items.map((x: GetAllTenantOutput) => {
                if (x.id === updateTenantInput.id) x = result;
                return x;
            });
        });
    }

    async delete(entityDto: EntityDto) {
        await tenantService.delete(entityDto);

        runInAction(() => {
            this.tenants.items = this.tenants.items.filter((x: GetAllTenantOutput) => x.id !== entityDto.id);
        });
    }

    async get(entityDto: EntityDto) {
        const result = await tenantService.get(entityDto);

        runInAction(() => {
            this.tenantModel = result;
        });
    }

    async getAll(pagedFilterAndSortedRequest: PagedTenantResultRequestDto) {
        const result = await tenantService.getAll(pagedFilterAndSortedRequest);

        runInAction(() => {
            this.tenants = result;
        });
    }
}

export default TenantStore;
