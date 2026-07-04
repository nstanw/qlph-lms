import { makeAutoObservable, runInAction } from "mobx";
import { EntityDto } from "../services/dto/entityDto";
import { PagedResultDto } from "../services/dto/pagedResultDto";
import { CreateOrUpdateUserInput } from "../services/user/dto/createOrUpdateUserInput";
import { GetRoles } from "../services/user/dto/getRolesOuput";
import { GetUserOutput } from "../services/user/dto/getUserOutput";
import { PagedUserResultRequestDto } from "../services/user/dto/PagedUserResultRequestDto";
import { UpdateUserInput } from "../services/user/dto/updateUserInput";
import userService from "../services/user/userService";

class UserStore {
    constructor() {
        makeAutoObservable(this); // Không cần dùng decorators
    }

    users!: PagedResultDto<GetUserOutput>;
    editUser!: CreateOrUpdateUserInput;
    roles: GetRoles[] = [];

    congViecUsers: any = {
        congViecHienTai: [],
        listCongViecs: [],
    };

    editRoles: any = {
        roleHienTai: [],
        listRoles: [],
    };

    async create(createUserInput: CreateOrUpdateUserInput) {
        const result = await userService.create(createUserInput);
        runInAction(() => {
            this.users.items.push(result);
        });
    }

    async update(updateUserInput: UpdateUserInput) {
        const result = await userService.update(updateUserInput);
        runInAction(() => {
            this.users.items = this.users.items.map((x: GetUserOutput) => {
                if (x.id === updateUserInput.id) x = result;
                return x;
            });
        });
    }

    async delete(entityDto: EntityDto) {
        await userService.delete(entityDto);
        runInAction(() => {
            this.users.items = this.users.items.filter((x: GetUserOutput) => x.id !== entityDto.id);
        });
    }

    async getRoles() {
        const result = await userService.getRoles();
        runInAction(() => {
            this.roles = result;
        });
    }

    async get(entityDto: EntityDto) {
        const result = await userService.get(entityDto);
        runInAction(() => {
            this.editUser = result;
        });
    }

    async createUser() {
        runInAction(() => {
            this.editUser = {
                userName: "",
                name: "",
                surname: "",
                emailAddress: "",
                isActive: false,
                roleNames: [],
                password: "",
                id: 0,
            };
            this.roles = [];
        });
    }

    async getAll(pagedFilterAndSortedRequest: PagedUserResultRequestDto) {
        const result = await userService.getAll(pagedFilterAndSortedRequest);
        runInAction(() => {
            this.users = result;
        });
    }

    async changeLanguage(languageName: string) {
        await userService.changeLanguage({ languageName: languageName });
    }

    async getAllCongViecForEdit(input) {
        const result = await userService.getAllCongViecForEdit(input);
        runInAction(() => {
            this.congViecUsers.listCongViecs = result.items.map((cv) => {
                return { label: cv.tencv, value: cv.macv };
            });
        });
    }

    async getCongViecOfNhanVien(MaNhanVien: string) {
        const result = await userService.getCongViecOfNhanVien(MaNhanVien);
        runInAction(() => {
            if (result === null) {
                this.congViecUsers.congViecHienTai = [];
            } else {
                this.congViecUsers.congViecHienTai = result.items.map((cv) => {
                    return cv.macv;
                });
            }
        });
    }
}

export default UserStore;
