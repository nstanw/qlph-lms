import React from "react";
import { DatePicker, Form, Input, Modal, Select } from "antd";
import { KhachHangDto } from "../../../../services/pks/dto/pksDtos";
import dayjs from "dayjs";

interface Props {
    visible: boolean;
    onCancel: () => void;
    onSave: (values: any) => void;
    initialValues?: KhachHangDto;
}

const CreateOrUpdateKhachHang: React.FC<Props> = ({ visible, onCancel, onSave, initialValues }) => {
    const [form] = Form.useForm();

    React.useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue({
                    ...initialValues,
                    ngaySinh: initialValues.ngaySinh ? dayjs(initialValues.ngaySinh) : null
                });
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    const handleSubmit = (values: any) => {
        onSave({
            ...values,
            ngaySinh: values.ngaySinh ? values.ngaySinh.format("YYYY-MM-DD") : null
        });
    };

    return (
        <Modal
            title={initialValues ? "Cập nhật thông tin khách hàng" : "Thêm mới khách hàng"}
            open={visible}
            onCancel={onCancel}
            onOk={() => form.submit()}
            destroyOnClose
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item name="hoTen" label="Họ và tên" rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="soDienThoai" label="Số điện thoại" rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="ngaySinh" label="Ngày sinh">
                    <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
                <Form.Item name="gioiTinh" label="Giới tính">
                    <Select placeholder="Chọn giới tính">
                        <Select.Option value="Nam">Nam</Select.Option>
                        <Select.Option value="Nữ">Nữ</Select.Option>
                        <Select.Option value="Khác">Khác</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item name="diaChi" label="Địa chỉ">
                    <Input.TextArea rows={2} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default CreateOrUpdateKhachHang;
