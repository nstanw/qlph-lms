export interface AuthenticationModel {
    userNameOrEmailAddress: string;
    password: string;
    rememberClient: boolean;
    exten: string;
    typeDevice: string;
}
