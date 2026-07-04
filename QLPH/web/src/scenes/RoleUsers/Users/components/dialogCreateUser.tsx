import { Button, Form, FormInstance, Input, Modal, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
import { useStore } from "../../../../helpers/use-store";
import { CreateOrUpdateUserInput } from "../../../../services/user/dto/createOrUpdateUserInput";
import DialogListRoles from "./dialogListRoles";

interface IPhanCongKhaoSat {
    onCancel: () => void;
    onOk: () => void;
}

const layout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 18 },
};

const DialogCreateUser: React.FC<IPhanCongKhaoSat> = observer(({ onCancel, onOk }) => {
    const { userStore } = useStore();
    const { editUser } = userStore;
    const formRef = React.useRef<FormInstance>(null);
    const [visiable, setVisiable] = React.useState(false);
    const [form] = Form.useForm();
    const [roleNames, setRoleNames] = React.useState<string[]>([]);
    const [visibleDialogListRoles, setVisibleDialogListRoles] = React.useState(false);

    React.useEffect(() => {
        userStore.createUser();
        userStore.getRoles();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visiable === true]);

    const handleCancel = () => {
        editUser.roleNames = [];
        form.resetFields();
        setVisiable(false);
        onCancel();
    };
    const onFinish = (_values: any) => {
        if (roleNames.length < 1) {
            message.error("Vui lòng chọn vai trò");
        } else {
            try {
                const input: CreateOrUpdateUserInput = {
                    ...form.getFieldsValue(),
                    roleNames: roleNames,
                    isActive: true,
                };
                userStore.create(input);
                form.resetFields();
                message.success("Thành công");
                editUser.roleNames = [];
                onOk();
                setVisiable(false);
            } catch (error) {
                setVisiable(false);
            }
        }
    };

    return (
        <>
            <Button type="primary" onClick={() => setVisiable(true)}>
                Tạo User mới
            </Button>
            <Modal
                title="Thêm mới User"
                open={visiable}
                onCancel={() => setVisiable(false)}
                footer={[
                    <Button onClick={handleCancel}>Đóng</Button>,
                    <Button type="primary" onClick={() => form.validateFields().then((values) => onFinish(values))}>
                        Lưu
                    </Button>,
                ]}
            >
                <Form form={form} ref={formRef} style={{ maxWidth: 600 }}>
                    <FormItem label="UserName" name="userName" rules={[{ required: true }]} {...layout}>
                        <Input />
                    </FormItem>
                    <FormItem label="Password" name="password" rules={[{ required: true }]} {...layout}>
                        <Input type="password" />
                    </FormItem>
                    <FormItem label="Name" name="name" rules={[{ required: true }]} {...layout}>
                        <Input />
                    </FormItem>
                    <FormItem label="Surname" name="surname" rules={[{ required: true }]} {...layout}>
                        <Input />
                    </FormItem>
                    <FormItem label="Email" name="emailAddress" {...layout} rules={[{ required: true }]}>
                        <Input />
                    </FormItem>
                    <FormItem label="Role Names" name="roleNames" {...layout}>
                        <Button
                            onClick={() => {
                                setVisibleDialogListRoles(true);
                            }}
                        >
                            Chọn vai trò
                        </Button>
                    </FormItem>
                </Form>
            </Modal>
            <DialogListRoles
                visiable={visibleDialogListRoles}
                onCancel={() => {
                    setVisibleDialogListRoles(false);
                }}
                onOk={() => {
                    setVisibleDialogListRoles(false);
                }}
                onChange={(values) => {
                    setRoleNames(values);
                }}
            />
        </>
    );
});
export default DialogCreateUser;
