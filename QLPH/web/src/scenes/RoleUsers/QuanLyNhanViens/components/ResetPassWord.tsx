import { Button, Form, Input, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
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

    return (
        <>
            <Form form={form} style={{ maxWidth: 600 }} onFinish={onFinishResetPasswordInput} key={"resetPass"}>
                <FormItem label="Mật khẩu admin" name="adminPassword" required {...layout}>
                    <Input type="password" />
                </FormItem>
                <FormItem label="Mật khẩu mới" name="newPasswordReset" required {...layout}>
                    <Input />
                </FormItem>
                <Form.Item {...tailLayout} name="submit2">
                    <Button type="primary" htmlType="submit">
                        Reset mật khẩu
                    </Button>
                </Form.Item>
            </Form>
        </>
    );
});
export default ResetPassWord;
