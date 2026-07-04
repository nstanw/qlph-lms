import { Button, Col, Form, FormInstance, Input, Modal, Row, message } from "antd";
import FormItem from "antd/lib/form/FormItem";
import { observer } from "mobx-react";
import React from "react";
import PhongBanSelect from "../../../../components/Selector/PhongBans/phongBanSelect";
import { updateChucVuInput } from "../../../../services/user/dto/updateChucVuInput";
import { ViewNhanVienChucVu } from "../../../../services/user/dto/ViewNhanVienChucVu";
import userService from "../../../../services/user/userService";

interface IPhanCongKhaoSat {
    onOk: () => void;
    rowSelected: ViewNhanVienChucVu;
}

const layout = {
    labelCol: { span: 10 },
    wrapperCol: { span: 24 },
};

const DialogUpdateChucVu: React.FC<IPhanCongKhaoSat> = observer(({ onOk, rowSelected }) => {
    const [form] = Form.useForm();
    const [visiable, setVisiable] = React.useState(false);
    const formRef = React.useRef<FormInstance>(null);

    React.useEffect(() => {
        form.setFieldsValue({
            maPhongBan: {
                label: rowSelected.tenPhongBan,
                value: rowSelected.maPhongBan,
                key: rowSelected.maPhongBan,
            },
        });
    }, []);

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
            const input: updateChucVuInput = {
                tenchucvu: values.tenChucVu,
                maPhongBan: values.maPhongBan.value,
                machucvu: rowSelected.maChucVu,
            };
            await userService.updateChucVu(input);
            form.resetFields();
            setVisiable(false);
            message.success("Thành công");
            onOk();
        } catch (error) {
            message.error("Đã xảy ra lỗi");
        }

        if (onOk) {
            onOk();
        }
    };

    return (
        <>
            <Button type="primary" onClick={() => setVisiable(true)}>
                Cập nhật
            </Button>
            <Modal
                title="Cập nhật chức vụ"
                open={visiable}
                onCancel={() => setVisiable(false)}
                footer={[
                    <Button key={"close"} onClick={handleCancel}>
                        Đóng
                    </Button>,
                    <Button key={"update"} type="primary" onClick={onSave}>
                        Cập nhật
                    </Button>,
                ]}
                width="50%"
            >
                <Row gutter={20}>
                    <Col span={12}>
                        <Form form={form} ref={formRef} style={{ maxWidth: 600 }} onFinish={onFinish} initialValues={rowSelected}>
                            <FormItem name="tenChucVu" label="Tên chức vụ" rules={[{ required: true }]} {...layout}>
                                <Input />
                            </FormItem>
                            <FormItem name="maPhongBan" label="Phòng ban" rules={[{ required: true }]} {...layout}>
                                <PhongBanSelect></PhongBanSelect>
                            </FormItem>
                        </Form>
                    </Col>
                </Row>
            </Modal>
        </>
    );
});
export default DialogUpdateChucVu;
