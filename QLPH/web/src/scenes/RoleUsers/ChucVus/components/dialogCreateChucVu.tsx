import { Button, Col, Form, FormInstance, Input, Modal, Row, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
import PhongBanSelect from "../../../../components/Selector/PhongBans/phongBanSelect";
import { createChucVuInput } from "../../../../services/user/dto/createChucVuInput";
import userService from "../../../../services/user/userService";

interface IPhanCongKhaoSat {
    onOk: () => void;
}

const layout = {
    labelCol: { span: 12 },
    wrapperCol: { span: 14 },
};

const DialogCreateChucVu: React.FC<IPhanCongKhaoSat> = observer(({ onOk }) => {
    const [form] = Form.useForm();
    const formRef = React.useRef<FormInstance>(null);
    const [visiable, setVisiable] = React.useState(false);

    const handleCancel = () => {
        form.resetFields();
        setVisiable(false);
    };

    const onSave = async () => {
        const values = form.getFieldsValue();
        await onFinish(values);
    };
    const onFinish = async (values: any) => {
        try {
            const input: createChucVuInput = {
                tenchucvu: values.tenchucvu,
                machucvu: values.machucvu,
                machucvuParent: values.machucvuParent,
            };
            await userService.createChucVu(input);
            form.resetFields();
            message.success("Thành công");
            onOk();
            setVisiable(false);
        } catch (error) {
            message.error("Đã xảy ra lỗi");
            console.log(error);

            setVisiable(false);
        }

        if (onOk) {
            onOk();
        }
    };

    return (
        <>
            <Button color="danger" variant="solid" onClick={() => setVisiable(true)}>
                Thêm Chức vụ mới
            </Button>
            <Modal
                title="Thêm mới Chức vụ"
                open={visiable}
                onCancel={() => setVisiable(false)}
                footer={[
                    <Button key={"close"} onClick={handleCancel}>
                        Đóng
                    </Button>,
                    <Button key={"add"} type="primary" onClick={onSave}>
                        Thêm mới
                    </Button>,
                ]}
                width="50%"
            >
                <Row gutter={20}>
                    <Col span={12}>
                        <Form form={form} ref={formRef} style={{ maxWidth: 600 }} onFinish={onFinish}>
                            <FormItem name="machucvu" label="Mã chức vụ" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="tenchucvu" label="Tên chức vụ" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="machucvuParent" label="Mã phòng ban" rules={[{ required: true }]} {...layout}>
                                <PhongBanSelect></PhongBanSelect>
                            </FormItem>
                        </Form>
                    </Col>
                </Row>
            </Modal>
        </>
    );
});
export default DialogCreateChucVu;
