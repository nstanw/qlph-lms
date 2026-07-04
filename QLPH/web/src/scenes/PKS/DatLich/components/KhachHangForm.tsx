import React from "react";
import { Form, Input, Select, DatePicker } from "antd";
import dayjs from "dayjs";

interface Props {
    form: any;
}

const KhachHangForm: React.FC<Props> = ({ form }) => (
    <Form form={form} layout="vertical">
        <Form.Item name="soDienThoai" label="Số điện thoại" rules={[{ required: true, message: "Nhập số điện thoại" }]}>
            <Input />
        </Form.Item>
        <Form.Item name="hoTen" label="Họ và tên" rules={[{ required: true, message: "Nhập họ tên" }]}>
            <Input />
        </Form.Item>
        <Form.Item name="gioiTinh" label="Giới tính">
            <Select>
                <Select.Option value="Nam">Nam</Select.Option>
                <Select.Option value="Nữ">Nữ</Select.Option>
                <Select.Option value="Khác">Khác</Select.Option>
            </Select>
        </Form.Item>
        <Form.Item name="ngaySinh" label="Ngày sinh">
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
        </Form.Item>
        <Form.Item name="diaChi" label="Địa chỉ">
            <Input.TextArea rows={2} />
        </Form.Item>
    </Form>
);

export default KhachHangForm;
