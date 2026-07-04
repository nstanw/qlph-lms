import React from "react";
import { Tag, Button } from "antd";

const columns = (onPay: (id: number) => void) => [
    {
        title: "Bệnh nhân",
        dataIndex: "hoTen",
        key: "hoTen",
        render: (text: string, record: any) => (
            <div>
                <div style={{ fontWeight: "bold" }}>{text}</div>
                <div style={{ fontSize: "12px" }}>{record.soDienThoai}</div>
            </div>
        )
    },
    {
        title: "Ngày khám",
        dataIndex: "ngayHen",
        key: "ngayHen",
    },
    {
        title: "Tổng tiền",
        dataIndex: "tongTien",
        key: "tongTien",
        render: (val: number) => <span style={{ color: "red", fontWeight: "bold" }}>{val.toLocaleString()}đ</span>
    },
    {
        title: "Trạng thái",
        dataIndex: "trangThai",
        key: "trangThai",
        render: (text: string) => (
            <Tag color={text === "TT_A" ? "green" : "orange"}>
                {text === "TT_A" ? "Đã thanh toán" : "Chờ thanh toán"}
            </Tag>
        )
    },
    {
        title: "Thao tác",
        key: "action",
        render: (_: any, record: any) => (
            record.trangThai === "TT_P" && (
                <Button type="primary" onClick={() => onPay(record.thanhToanId)}>
                    Thu tiền
                </Button>
            )
        ),
    }
];

export default columns;
