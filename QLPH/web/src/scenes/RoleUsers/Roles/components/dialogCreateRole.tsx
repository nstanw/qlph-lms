import { Button, Col, Form, FormInstance, Input, Modal, Row, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
import { useStore } from "../../../../helpers/use-store";
import { CreateRoleInput } from "../../../../services/role/dto/createRoleInput";
import DialogListPermission from "./dialogListPermission";

interface IPhanCongKhaoSat {
    onCancel: () => void;
    onOk: () => void;
}

const layout = {
    labelCol: { span: 12 },
    wrapperCol: { span: 14 },
};

// const tailLayout = {
//   wrapperCol: { offset: 8, span: 16 },
// };

const DialogCreateRole: React.FC<IPhanCongKhaoSat> = observer(({ onCancel, onOk }) => {
    const [form] = Form.useForm();
    const { roleStore } = useStore();
    const { roleEdit } = roleStore;
    const formRef = React.useRef<FormInstance>(null);
    const [grantedPermissions, setGrantedPermissions] = React.useState<any[]>([]);
    const [visiable, setVisiable] = React.useState(false);
    const [visibleDialogListPermission, setVisibleDialogListPermission] = React.useState(false);

    React.useEffect(() => {
        roleStore.getAllPermissions();
    }, []);

    const handleCancel = () => {
        form.resetFields();
        setVisiable(false);
        onCancel();
    };
    const onFinish = (values: any) => {
        if (grantedPermissions.length < 1) {
            message.error("Vui lòng chọn permission");
        } else {
            try {
                const input: CreateRoleInput = {
                    name: values.name,
                    displayName: values.displayName,
                    normalizedName: values.displayName.toUpperCase(),
                    description: values.description,
                    grantedPermissions: grantedPermissions,
                };
                roleStore.create(input);
                form.resetFields();
                setGrantedPermissions([]);
                message.success("Thành công");
                onOk();
                setVisiable(false);
            } catch (error) {
                setVisiable(false);
            }
        }
        if (onOk) {
            onOk();
        }
    };

    return (
        <>
            <Button type="primary" onClick={() => setVisiable(true)}>
                Thêm Roles
            </Button>
            <Modal
                title="Thêm mới Role"
                open={visiable}
                onCancel={() => setVisiable(false)}
                footer={[
                    <Button onClick={handleCancel}>Đóng</Button>,
                    <Button type="primary" onClick={() => form.validateFields().then((values) => onFinish(values))}>
                        Lưu
                    </Button>,
                ]}
                width="50%"
            >
                <Row gutter={20}>
                    <Col span={24}>
                        <Form form={form} ref={formRef} style={{ maxWidth: 600 }}>
                            <FormItem name="name" label="Name" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="displayName" label="Display Name" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="description" label="Description" {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="grantedPermissions" label="RolePermission" {...layout}>
                                <Button
                                    onClick={() => {
                                        roleEdit.grantedPermissionNames = grantedPermissions;
                                        setVisibleDialogListPermission(true);
                                    }}
                                >
                                    Chọn permission
                                </Button>
                            </FormItem>
                        </Form>
                    </Col>
                </Row>
            </Modal>
            <DialogListPermission
                visiable={visibleDialogListPermission}
                onCancel={() => {
                    setVisibleDialogListPermission(false);
                }}
                onOk={() => {
                    setVisibleDialogListPermission(false);
                }}
                onChange={(values) => {
                    setGrantedPermissions(values);
                }}
            />
        </>
    );
});
export default DialogCreateRole;
