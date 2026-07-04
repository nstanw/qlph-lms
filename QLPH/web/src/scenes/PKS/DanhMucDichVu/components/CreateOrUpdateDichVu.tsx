import React from "react";
import { Form, Input, InputNumber, Modal, Select } from "antd";
import { DichVuDto } from "../../../../services/pks/dto/pksDtos";

interface Props {
    visible: boolean;
    onCancel: () => void;
    onSave: (values: any) => void;
    initialValues?: DichVuDto;
}

const CreateOrUpdateDichVu: React.FC<Props> = ({ visible, onCancel, onSave, initialValues }) => {
    const [form] = Form.useForm();

    React.useEffect(() => {
        if (visible) {
            form.setFieldsValue(initialValues || { trangThai: true });
        } else {
            form.resetFields();
        }
    }, [visible, initialValues, form]);

    return (
        <Modal
            title={initialValues ? "Cập nhật dịch vụ" : "Thêm mới dịch vụ"}
            open={visible}
            onCancel={onCancel}
            onOk={() => form.submit()}
            destroyOnClose
        >
            <Form form={form} layout="vertical" onFinish={onSave}>
                <Form.Item name="tenDichVu" label="Tên dịch vụ" rules={[{ required: true, message: "Vui lòng nhập tên dịch vụ" }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="nhomDichVu" label="Nhóm dịch vụ">
                    <Select placeholder="Chọn nhóm dịch vụ">
                        <Select.Option value="Khám bệnh">Khám bệnh</Select.Option>
                        <Select.Option value="Xét nghiệm">Xét nghiệm</Select.Option>
                        <Select.Option value="Siêu âm">Siêu âm</Select.Option>
                        <Select.Option value="X-Quang">X-Quang</Select.Option>
                        <Select.Option value="Thủ thuật">Thủ thuật</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item name="donGia" label="Đơn giá (VNĐ)" rules={[{ required: true, message: "Vui lòng nhập đơn giá" }]}>
                    <InputNumber style={{ width: "100%" }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                </Form.Item>
                {initialValues && (
                    <Form.Item name="trangThai" label="Trạng thái" valuePropName="checked">
                        <Select>
                            <Select.Option value={true}>Đang hoạt động</Select.Option>
                            <Select.Option value={false}>Ngừng kinh doanh</Select.Option>
                        </Select>
                    </Form.Item>
                )}
            </Form>
        </Modal>
    );
};

export default CreateOrUpdateDichVu;
