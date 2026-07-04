import React from "react";
import { Form, Input, InputNumber, Modal, Row, Col, Divider } from "antd";

interface Props {
    visible: boolean;
    onCancel: () => void;
    onSave: (values: any) => void;
    patientName: string;
    initialValues?: any;
}

const DoChiSoForm: React.FC<Props> = ({ visible, onCancel, onSave, patientName, initialValues }) => {
    const [form] = Form.useForm();

    React.useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue(initialValues);
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    return (
        <Modal
            title={`Đo chỉ số sinh hiệu: ${patientName}`}
            open={visible}
            onCancel={onCancel}
            onOk={() => form.submit()}
            width={600}
        >
            <Form form={form} layout="vertical" onFinish={onSave}>
                <Divider orientation="left">Huyết áp & Tim mạch</Divider>
                <Row gutter={16}>
                    <Col span={8}>
                        <Form.Item name="huyetApTamThu" label="HA Tâm thu (mmHg)">
                            <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item name="huyetApTamTruong" label="HA Tâm trương">
                            <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item name="nhipTim" label="Nhịp tim (l/p)">
                            <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>
                </Row>

                <Divider orientation="left">Thông số cơ thể</Divider>
                <Row gutter={16}>
                    <Col span={8}>
                        <Form.Item name="canNang" label="Cân nặng (kg)">
                            <InputNumber style={{ width: "100%" }} step={0.1} />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item name="chieuCao" label="Chiều cao (cm)">
                            <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item name="nhietDo" label="Nhiệt độ (°C)">
                            <InputNumber style={{ width: "100%" }} step={0.1} />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item name="ghiChu" label="Ghi chú khác">
                    <Input.TextArea rows={2} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default DoChiSoForm;
