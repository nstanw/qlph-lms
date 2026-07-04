import { Button, Checkbox, Col, Form, Input, List, Modal, Row, Tabs, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
import { useStore } from "../../../../helpers/use-store";
import { UpdateUserInput } from "../../../../services/user/dto/updateUserInput";
import ChangePassWord from "./ChangePassWord";
import DialogListRoles from "./dialogListRoles";
import ResetPassWord from "./ResetPassWord";

interface IPhanCongKhaoSat {
    onCancel: () => void;
    onOk: () => void;
    visiable: boolean;
}

const layout = {
    labelCol: { span: 8 },
    wrapperCol: { span: 16 },
};

const tailLayout = {
    wrapperCol: { offset: 8, span: 16 },
};

const DialogUpdateUser: React.FC<IPhanCongKhaoSat> = observer(({ visiable, onCancel, onOk }) => {
    const [form] = Form.useForm();
    const { userStore } = useStore();
    const { editUser } = userStore;
    const [roleNames, setRoleNames] = React.useState<any[]>([]);
    const [visibleDialogListRoles, setVisibleDialogListRoles] = React.useState(false);
    const [isActive, setIsActive] = React.useState(false);

    React.useEffect(() => {
        userStore.getRoles();
        if (editUser) {
            setIsActive(editUser.isActive);
            form.setFieldsValue(editUser);
        }
    }, [visiable === true]);

    const handleCancel = () => {
        onCancel();
    };
    const onFinish = async (_: any) => {
        if (editUser.roleNames.length < 1 && roleNames.length < 1) {
            message.error("Vui lòng chọn vai trò");
        } else {
            try {
                const input: UpdateUserInput = {
                    ...form.getFieldsValue(),
                    isActive: isActive,
                    id: editUser.id,
                    roleNames: roleNames,
                };
                await userStore.update(input);
                message.success("Thành công");
                onOk();
                form.resetFields();
            } catch (error) {
                message.error("Đã xảy ra lỗi");
            }
        }
    };
    const onChangeActive = (e) => {
        setIsActive(e.target.checked);
    };

    const items = [
        {
            key: "1",
            label: "Thông tin",
            children: (
                <Row gutter={10}>
                    <Col span={12} key={"edit"}>
                        <Form form={form} style={{ maxWidth: 600 }} onFinish={onFinish} key={"editInfo"}>
                            <FormItem label="UserName" name="userName" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem label="Name" name="name" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem label="Surname" name="surname" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem label="Email" name="emailAddress" {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem label="Active" name="isActive" {...layout}>
                                <Checkbox checked={isActive} onChange={onChangeActive}>
                                    Active
                                </Checkbox>
                            </FormItem>
                            <FormItem label="Role Names" name="roleNames" {...layout}>
                                <Button onClick={() => setVisibleDialogListRoles(true)}>Chọn vai trò</Button>
                            </FormItem>
                            <Form.Item {...tailLayout} name="submit">
                                <Button type="primary" htmlType="submit">
                                    Thay đổi thông tin
                                </Button>
                            </Form.Item>
                        </Form>
                    </Col>
                    <Col span={12} key={"Roldes"}>
                        <List
                            style={{ marginTop: 8 }}
                            header="Roles Name"
                            bordered
                            dataSource={editUser === undefined ? [] : editUser.roleNames}
                            renderItem={(item, index) => <List.Item>{index + 1 + " - " + item}</List.Item>}
                        />
                    </Col>
                </Row>
            ),
        },
        {
            key: "2",
            label: "Reset mật khẩu",
            children: <ResetPassWord onOk={() => onOk()} />,
        },
        {
            key: "3",
            label: "Thay đổi mật khẩu",
            children: <ChangePassWord onOk={() => onOk()} />,
        },
    ];

    return (
        <>
            <Modal
                title="Thay đổi thông tin User"
                open={visiable}
                onCancel={() => onCancel()}
                footer={[<Button onClick={handleCancel}>Đóng</Button>]}
                width="65%"
            >
                <Tabs defaultActiveKey="1" items={items} />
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
export default DialogUpdateUser;
