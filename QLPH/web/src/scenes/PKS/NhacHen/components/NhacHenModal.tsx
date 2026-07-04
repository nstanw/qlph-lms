import React, { useEffect } from 'react';
import { Modal, Form, Select, Input } from 'antd';

interface Props {
    visible: boolean;
    onCancel: () => void;
    onSave: (values: any) => void;
    initialValues?: any;
    patientName: string;
}

const NhacHenModal: React.FC<Props> = ({ visible, onCancel, onSave, initialValues, patientName }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible && initialValues) {
            form.setFieldsValue({
                ttnh: initialValues.ttnh || 'TT_P',
                ghiChuNhacHen: initialValues.ghiChuNhacHen
            });
        } else {
            form.resetFields();
        }
    }, [visible, initialValues, form]);

    return (
        <Modal
            title={`Cập nhật nhắc hẹn: ${patientName}`}
            open={visible}
            onCancel={onCancel}
            onOk={() => form.submit()}
            okText="Lưu kết quả"
            cancelText="Hủy"
            destroyOnClose
        >
            <Form form={form} layout="vertical" onFinish={onSave}>
                <Form.Item
                    name="ttnh"
                    label="Trạng thái cuộc gọi"
                    rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
                >
                    <Select>
                        <Select.Option value="TT_P">Chờ gọi nhắc</Select.Option>
                        <Select.Option value="TT_A">Đã nhắc (Thành công)</Select.Option>
                        <Select.Option value="TT_W">Chờ gọi lại (Không nghe máy)</Select.Option>
                        <Select.Option value="TT_R">Khách báo hủy lịch</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item
                    name="ghiChuNhacHen"
                    label="Ghi chú cuộc gọi"
                >
                    <Input.TextArea rows={4} placeholder="Nhập phản hồi của khách hàng..." />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default NhacHenModal;
