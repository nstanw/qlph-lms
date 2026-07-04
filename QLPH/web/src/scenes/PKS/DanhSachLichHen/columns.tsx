import React from "react";
import { Tag, Button, Space } from "antd";
import dayjs from "dayjs";

const columns = (onCheckIn: (id: number) => void, onCancel: (id: number) => void) => [
    {
        title: "Giờ",
        dataIndex: "gioHen",
        key: "gioHen",
        width: 80,
        render: (text: string) => <b>{text}</b>
    },
    {
        title: "Bệnh nhân",
        dataIndex: "hoTen",
        key: "hoTen",
        width: 200,
        render: (text: string, record: any) => (
            <div>
                <div style={{ fontWeight: "bold" }}>{text}</div>
                <div style={{ fontSize: "12px", color: "#888" }}>{record.soDienThoai}</div>
            </div>
        )
    },
    {
        title: "Lý do",
        dataIndex: "lyDoKham",
        key: "lyDoKham",
        ellipsis: true,
    },
    {
        title: "Trạng thái",
        dataIndex: "ttpl",
        key: "ttpl",
        width: 150,
        render: (text: string) => {
            let color = "blue";
            let label = "Chưa xác định";
            if (text === "TT_P") {
                color = "orange";
                label = "Chờ tiếp nhận";
            }
            if (text === "TT_A") {
                color = "green";
                label = "Đã tiếp nhận";
            }
            if (text === "TT_R") {
                color = "red";
                label = "Đã hủy";
            }
            return <Tag color={color}>{label}</Tag>;
        }
    },
    {
        title: "Thao tác",
        key: "action",
        width: 200,
        render: (_: any, record: any) => (
            <Space>
                {record.ttpl === "TT_P" && (
                    <>
                        <Button type="primary" size="small" onClick={() => onCheckIn(record.lichHenId)}>
                            Tiếp nhận (Check-in)
                        </Button>
                        <Button danger size="small" onClick={() => onCancel(record.lichHenId)}>
                            Hủy
                        </Button>
                    </>
                )}
            </Space>
        ),
    }
];

export default columns;
