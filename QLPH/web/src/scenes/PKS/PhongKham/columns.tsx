import React from "react";
import { Tag, Button } from "antd";
import { ViewLichHenTrongNgayDto } from "../../../services/pks/dto/pksDtos";

const columns = (onKhamAction: (record: ViewLichHenTrongNgayDto) => void) => [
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
        render: (text: string, record: any) => (
            <div>
                <div style={{ fontWeight: 600 }}>{text}</div>
                <div style={{ fontSize: '13px' }}>{record.tuoi} tuổi • {record.soDienThoai}</div>
            </div>
        )
    },
    { title: "Lý do khám", dataIndex: "lyDoKham", key: "lyDoKham" },
    { 
        title: "Tình trạng", 
        key: "ttlt", 
        width: 160,
        render: (record: ViewLichHenTrongNgayDto) => (
            <Tag color={record.ttlt === "TT_A" ? "green" : "orange"}>
                {record.ttlt === "TT_A" ? "✓ Đã đo sinh hiệu" : "Chưa đo sinh hiệu"}
            </Tag>
        )
    },
    {
        title: "Thao tác",
        key: "action",
        width: 120,
        align: 'center' as const,
        render: (_: any, record: ViewLichHenTrongNgayDto) => (
            <Button type="primary" size="small" onClick={() => onKhamAction(record)}>
                Vào khám
            </Button>
        ),
    }
];

export default columns;
