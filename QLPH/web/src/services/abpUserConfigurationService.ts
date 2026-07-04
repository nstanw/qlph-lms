import { UserConfigurations } from '../models/Login/UserConfigurations';
import http from './httpService';
class AbpUserConfigurationService {
    public async getAll() : Promise<UserConfigurations> {
        const result = await http.get('/AbpUserConfiguration/GetAll');        
        return result.data.result;
    }
}

export default new AbpUserConfigurationService();
