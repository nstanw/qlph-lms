import React from "react";
import { Tag } from "antd";

const columns = (onEdit: (record: any) => void, onDelete: (id: number) => void) => [
    {
        title: "Tên dịch vụ",
        dataIndex: "tenDichVu",
        key: "tenDichVu",
        sorter: true,
    },
    {
        title: "Nhóm dịch vụ",
        dataIndex: "nhomDichVu",
        key: "nhomDichVu",
        render: (text: string) => <Tag color="cyan">{text || "Chưa phân nhóm"}</Tag>,
    },
    {
        title: "Đơn giá",
        dataIndex: "donGia",
        key: "donGia",
        render: (val: number) => <b>{val.toLocaleString()} VNĐ</b>,
    },
    {
        title: "Trạng thái",
        dataIndex: "trangThai",
        key: "trangThai",
        render: (val: boolean) => (
            <Tag color={val ? "green" : "red"}>{val ? "Đang hoạt động" : "Ngừng kinh doanh"}</Tag>
        ),
    },
];

export default columns;
