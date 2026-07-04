import React from "react";
import { Button, Form, Input, Modal, Spin, message } from "antd";
import { observer } from "mobx-react";
import FormItem from "antd/lib/form/FormItem";
import sessionService from "../../services/session/sessionService";
import { ChangePasswordDto } from "../../services/session/dto/ChangePasswordDto";

interface IPhanCongKhaoSat {
    onCancel: () => void;
    onOk: () => void;
    visiable: boolean;
}

const layout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 16 },
};

const tailLayout = {
    wrapperCol: { offset: 6, span: 16 },
};

const DialogChangePassword: React.FC<IPhanCongKhaoSat> = observer(({ visiable, onCancel, onOk }) => {
    const [form] = Form.useForm();
    const [spinning, setSpinning] = React.useState(false);

    const handleCancel = () => {
        onCancel();
    };
    const onFinish = async (values: any) => {
        try {
            setSpinning(true);
            let input: ChangePasswordDto = {
                newPassword: values.newPassword,
            };
            await sessionService.changePassword(input);
            message.success("Thay đổi mật khẩu thành công");
            onOk();
            form.resetFields();
            setSpinning(false);
        } catch (error) {
            message.error("Đã xảy ra lỗi");
            setSpinning(false);
        }
    };

    return (
        <Modal
            title="Thay đổi mật khẩu tài khoản"
            open={visiable}
            onCancel={() => onCancel()}
            footer={[<Button onClick={handleCancel}>Đóng</Button>]}
            width="65%"
        >
            <Spin spinning={spinning}>
                <Form form={form} onFinish={onFinish}>
                    <FormItem label="Nhập mật khẩu mới" name="newPassword" {...layout} rules={[{ required: true }]}>
                        <Input />
                    </FormItem>
                    <Form.Item {...tailLayout} name="submit">
                        <Button type="primary" htmlType="submit">
                            Thay đổi mật khẩu
                        </Button>
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    );
});
export default DialogChangePassword;
