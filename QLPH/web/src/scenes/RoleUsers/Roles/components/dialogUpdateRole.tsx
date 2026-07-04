import { Button, Col, Form, FormInstance, Input, Modal, Row, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
import { useStore } from "../../../../helpers/use-store";
import { UpdateRoleInput } from "../../../../services/role/dto/updateRoleInput";
import roleService from "../../../../services/role/roleService";
import DialogListPermission from "./dialogListPermission";

interface IPhanCongKhaoSat {
    onCancel: () => void;
    onOk: () => void;
    visiable: boolean;
}

const layout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 14 },
};

// const tailLayout = {
//   wrapperCol: { offset: 8, span: 16 },
// };

const DialogUpdateRole: React.FC<IPhanCongKhaoSat> = observer(({ visiable, onCancel, onOk }) => {
    const [form] = Form.useForm();
    const { roleStore } = useStore();
    const { roleEdit } = roleStore;
    const formRef = React.useRef<FormInstance>(null);
    const [grantedPermissions, setGrantedPermissions] = React.useState<any[]>([]);
    const [visibleDialogListPermission, setVisibleDialogListPermission] = React.useState(false);

    React.useEffect(() => {
        form.setFieldsValue({
            ...roleEdit.role,
            grantedPermissions: roleEdit.grantedPermissionNames,
        });
    }, [visiable === true]);

    const handleCancel = () => {
        onCancel();
    };
    const onFinish = async (values: any) => {
        if (roleEdit.grantedPermissionNames.length < 1 && grantedPermissions.length < 1) {
            message.error("Vui lòng chọn permission");
        } else {
            try {
                const input: UpdateRoleInput = {
                    id: roleEdit.role.id,
                    name: values.name,
                    displayName: values.displayName,
                    normalizedName: values.displayName.toUpperCase(),
                    description: values.description,
                    grantedPermissions: grantedPermissions.length < 1 ? roleEdit.grantedPermissionNames : grantedPermissions,
                };
                await roleService.update(input);
                message.success("Thành công");
                onOk();
                form.resetFields();
            } catch (error) {
                message.error("Đã xảy ra lỗi");
            }
        }
    };

    return (
        <>
            <Modal
                title="Edit Role"
                open={visiable}
                onCancel={() => onCancel()}
                footer={[
                    <Button onClick={handleCancel}>Đóng</Button>,
                    <Button type="primary" onClick={() => form.validateFields().then((values) => onFinish(values))}>
                        Lưu
                    </Button>,
                ]}
                width="50%"
            >
                <Row>
                    <Col span={24}>
                        <Form form={form} ref={formRef}>
                            <FormItem name="name" label="Name" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="displayName" label="Display Name" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="description" label="Description" {...layout}>
                                <Input.TextArea rows={4} />
                            </FormItem>
                            <FormItem name="grantedPermissions" label="RolePermission" {...layout}>
                                <Button type="primary" onClick={() => setVisibleDialogListPermission(true)}>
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
export default DialogUpdateRole;
