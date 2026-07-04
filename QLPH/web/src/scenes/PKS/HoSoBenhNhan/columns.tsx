import React from "react";
import { Tag } from "antd";

const columns = [
    {
        title: "Ngày khám",
        dataIndex: "ngayHen",
        key: "ngayHen",
        width: 120,
    },
    {
        title: "Lần khám",
        dataIndex: "lanKhamThuN",
        key: "lanKhamThuN",
        width: 100,
        render: (val: number) => <Tag color="purple">Lần {val}</Tag>
    },
    {
        title: "Bệnh nhân",
        dataIndex: "hoTen",
        key: "hoTen",
        width: 180,
    },
    {
        title: "Lý do",
        dataIndex: "lyDoKham",
        key: "lyDoKham",
    },
    {
        title: "Chẩn đoán",
        dataIndex: "chanDoan",
        key: "chanDoan",
        render: (text: string) => <span style={{ fontWeight: "bold" }}>{text}</span>
    },
    {
        title: "Thanh toán",
        dataIndex: "tongTien",
        key: "tongTien",
        width: 120,
        render: (val: number) => (val > 0 ? `${val.toLocaleString()}đ` : "-")
    }
];

export default columns;
