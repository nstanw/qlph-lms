class LoginModel {
    tenancyName!: string;
    userNameOrEmailAddress!: string;
    password!: string;
    exten!: string;
    typeDevice!: string;

    rememberMe!: boolean;
    showModal!: boolean;

    toggleRememberMe = () => {
        this.rememberMe = !this.rememberMe;
    };

    toggleShowModal = () => {
        this.showModal = !this.showModal;
    };
}

export default LoginModel;
