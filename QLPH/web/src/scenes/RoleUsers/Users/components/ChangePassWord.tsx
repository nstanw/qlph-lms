import { Button, Form, Input, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import { changePasswordOfUserInput } from "../../../../services/user/dto/changePasswordOfUserInput";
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

const ChangePassWord: React.FC<IPhanCongKhaoSat> = observer(({ onOk }) => {
    const [form] = Form.useForm();

    const onFinishChangePassWord = async (values) => {
        if (!values.currentPassword || !values.newPassword) {
            message.error("Vui lòng nhập hết các trường");
        } else {
            try {
                const input: changePasswordOfUserInput = {
                    currentPassword: values.currentPassword,
                    newPassword: values.newPassword,
                };
                await userService.changePassword(input);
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
            <Form form={form} style={{ maxWidth: 600 }} onFinish={onFinishChangePassWord} key={"changePass"}>
                <FormItem label="Mật khẩu hiện tại" name="currentPassword" required {...layout}>
                    <Input type="password" />
                </FormItem>
                <FormItem label="Mật khẩu mới" name="newPassword" required {...layout}>
                    <Input />
                </FormItem>
                <Form.Item {...tailLayout} name="submit1">
                    <Button type="primary" htmlType="submit">
                        Thay đổi mật khẩu
                    </Button>
                </Form.Item>
            </Form>
        </>
    );
});
export default ChangePassWord;
