import React from "react";
import { Tag } from "antd";

const columns = [
    {
        title: "STT",
        dataIndex: "stt",
        key: "stt",
        width: 60,
        render: (_: any, __: any, index: number) => index + 1,
    },
    {
        title: "Họ tên",
        dataIndex: "hoTen",
        key: "hoTen",
        width: 180,
    },
    {
        title: "Tuổi",
        dataIndex: "tuoi",
        key: "tuoi",
        width: 80,
    },
    {
        title: "Giờ hẹn",
        dataIndex: "gioHen",
        key: "gioHen",
        width: 100,
    },
    {
        title: "Lý do khám",
        dataIndex: "lyDoKham",
        key: "lyDoKham",
    },
    {
        title: "Vị trí / Cột",
        dataIndex: "cotHangCho",
        key: "cotHangCho",
        width: 150,
        render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    {
        title: "Thời gian chờ",
        dataIndex: "thoiGianChoPhut",
        key: "thoiGianChoPhut",
        width: 120,
        render: (val: number) => (
            <span style={{ color: val > 30 ? "red" : "inherit", fontWeight: val > 30 ? "bold" : "normal" }}>
                {val} phút
            </span>
        ),
    },
];

export default columns;
