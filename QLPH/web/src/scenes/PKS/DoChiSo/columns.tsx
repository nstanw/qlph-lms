import React from "react";
import { Tag, Button } from "antd";
import { ViewLichHenTrongNgayDto } from "../../../services/pks/dto/pksDtos";

const columns = (onInputAction: (record: ViewLichHenTrongNgayDto) => void) => [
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
                <div style={{ fontSize: '12px', color: '#888' }}>{record.soDienThoai}</div>
            </div>
        )
    },
    { title: "Lý do khám", dataIndex: "lyDoKham", key: "lyDoKham" },
    { 
        title: "Trạng thái", 
        key: "ttlt", 
        width: 150,
        render: () => <Tag color="orange">Chờ đo chỉ số</Tag>
    },
    {
        title: "Thao tác",
        key: "action",
        width: 150,
        align: 'center' as const,
        render: (_: any, record: ViewLichHenTrongNgayDto) => (
            <Button type="primary" size="small" onClick={() => onInputAction(record)}>
                Nhập chỉ số
            </Button>
        ),
    }
];

export default columns;
