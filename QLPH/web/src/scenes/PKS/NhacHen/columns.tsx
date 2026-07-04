import React from 'react';
import { Button, Tag, Space } from 'antd';
import { PhoneOutlined, EditOutlined } from '@ant-design/icons';
import { ViewLichHenTrongNgayDto } from '../../../services/pks/dto/pksDtos';

const getColumns = (onUpdate: (record: ViewLichHenTrongNgayDto) => void) => [
    {
        title: 'Giờ hẹn',
        dataIndex: 'gioHen',
        key: 'gioHen',
        width: 100,
        render: (text: string) => <b>{text}</b>
    },
    {
        title: 'Họ tên',
        dataIndex: 'hoTen',
        key: 'hoTen',
        render: (text: string, record: ViewLichHenTrongNgayDto) => (
            <div>
                <div><b>{text}</b></div>
                <div style={{ fontSize: '12px', color: '#8c8c8c' }}>{record.tuoi} tuổi - {record.gioiTinh}</div>
            </div>
        )
    },
    {
        title: 'Số điện thoại',
        dataIndex: 'soDienThoai',
        key: 'soDienThoai',
        render: (text: string) => (
            <span><PhoneOutlined style={{ color: '#52c41a', marginRight: 8 }} />{text}</span>
        )
    },
    {
        title: 'Lý do khám',
        dataIndex: 'lyDoKham',
        key: 'lyDoKham',
    },
    {
        title: 'Trạng thái nhắc',
        dataIndex: 'ttnh',
        key: 'ttnh',
        render: (ttnh: string) => {
            let color = 'default';
            let label = 'Chờ nhắc';
            if (ttnh === 'TT_A') { color = 'green'; label = 'Đã nhắc'; }
            if (ttnh === 'TT_W') { color = 'orange'; label = 'Chờ gọi lại'; }
            if (ttnh === 'TT_R') { color = 'red'; label = 'Khách hủy'; }
            return <Tag color={color}>{label}</Tag>;
        }
    },
    {
        title: 'Ghi chú cuộc gọi',
        dataIndex: 'ghiChuNhacHen',
        key: 'ghiChuNhacHen',
    },
    {
        title: 'Thao tác',
        key: 'action',
        fixed: 'right' as const,
        width: 120,
        render: (_: any, record: ViewLichHenTrongNgayDto) => (
            <Space size="middle">
                <Button 
                    type="primary" 
                    icon={<EditOutlined />} 
                    onClick={() => onUpdate(record)}
                >
                    Cập nhật
                </Button>
            </Space>
        ),
    },
];

export default getColumns;
