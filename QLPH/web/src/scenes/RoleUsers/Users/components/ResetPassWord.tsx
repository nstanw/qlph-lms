import { Button, Form, Input, message, Modal, Space } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import { useStore } from "../../../../helpers/use-store";
import { ResetPasswordInput } from "../../../../services/user/dto/ResetPasswordInput";
import userService from "../../../../services/user/userService";

interface IPhanCongKhaoSat {
    onOk: () => void;
}

const layout = {
    labelCol: { span: 8 },
    wrapperCol: { span: 16 },
};

const tailLayout = {
    wrapperCol: { offset: 8, span: 16 },
};

const ResetPassWord: React.FC<IPhanCongKhaoSat> = observer(({ onOk }) => {
    const [form] = Form.useForm();
    const { userStore } = useStore();
    const { editUser } = userStore;

    const handleUnlockAccount = () => {
        Modal.confirm({
            title: "Hành động nguy hiểm",
            content: "Bạn có chắc chắn muốn mở khóa tài khoản cho thiết bị khác. Hành động rất nguy hiểm nếu chưa xác mình thông tin!!!!!?",
            onOk: async () => {
                try {
                    const response = await userService.moKhoaDangNhapThietBi(editUser.userName);
                    if (response) {
                        message.success("Mở khóa tài khoản thành công");
                    } else {
                        message.error("Đã đóng đăng nhập thiết bị khác");
                    }
                } catch (error) {
                    message.error("Đã xảy ra lỗi khi mở khóa tài khoản");
                }
            },
        });
    };

    const onFinishResetPasswordInput = async (values) => {
        if (!values.adminPassword || !values.newPasswordReset) {
            message.error("Vui lòng nhập hết các trường");
        } else {
            try {
                const input: ResetPasswordInput = {
                    adminPassword: values.adminPassword,
                    userId: editUser.id,
                    newPassword: values.newPasswordReset,
                };
                await userService.resetPassword(input);
                message.success("Thay đổi mật khẩu thành công");
                if (onOk) {
                    onOk();
                }
                form.resetFields();
            } catch (error) {
                message.error("Đã xảy ra lỗi");
            }
        }
    };

    const initialValues = {
        adminPassword: "1",
        newPasswordReset: "123456",
    };

    return (
        <>
            <h3>Mã Nhân Viên: {editUser.userName}</h3>

            <Form form={form} style={{ maxWidth: 600 }} onFinish={onFinishResetPasswordInput} key={"resetPass"} initialValues={initialValues}>
                <FormItem label="Mật khẩu admin" name="adminPassword" required {...layout}>
                    <Input type="password" />
                </FormItem>
                <FormItem label="Mật khẩu mới" name="newPasswordReset" required {...layout}>
                    <Input />
                </FormItem>
                <Form.Item {...tailLayout} name="submit2">
                    <Space>
                        <Button type="primary" htmlType="submit">
                            Reset mật khẩu
                        </Button>
                        <Button color="danger" variant="solid" onClick={handleUnlockAccount}>
                            Mở khóa nhập tài khoản thiết bị khác
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </>
    );
});
export default ResetPassWord;
