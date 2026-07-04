import React, { useEffect, useState } from 'react';
import { Card, Select, Spin, Alert, Table, Tabs, Tag, Typography, Space } from 'antd';
import { CalendarOutlined, ClockCircleOutlined, UserOutlined, EnvironmentOutlined } from '@ant-design/icons';
import qlphService, { HocSinhDto, ThoiKhoaBieuDto } from '../../../services/qlph/qlphService';

const { Title, Text } = Typography;
const { Option } = Select;

const Schedule: React.FC = () => {
    const [hocSinhs, setHocSinhs] = useState<HocSinhDto[]>([]);
    const [activeHocSinh, setActiveHocSinh] = useState<HocSinhDto | null>(null);
    const [lessons, setLessons] = useState<ThoiKhoaBieuDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [lessonsLoading, setLessonsLoading] = useState(false);

    useEffect(() => {
        async function init() {
            try {
                const list = await qlphService.getHocSinhsOfPhuHuynh();
                setHocSinhs(list);
                if (list.length > 0) {
                    const savedId = localStorage.getItem('activeHocSinhId');
                    const found = list.find(h => h.hocSinhId.toString() === savedId);
                    setActiveHocSinh(found || list[0]);
                }
            } catch (err) {
                console.error("Lỗi khởi tạo TKB:", err);
            } finally {
                setLoading(false);
            }
        }
        init();
    }, []);

    useEffect(() => {
        if (!activeHocSinh) return;

        async function loadLessons() {
            setLessonsLoading(true);
            try {
                const data = await qlphService.getThoiKhoaBieu(activeHocSinh!.hocSinhId);
                setLessons(data);
            } catch (err) {
                console.error("Lỗi tải thời khóa biểu:", err);
            } finally {
                setLessonsLoading(false);
            }
        }
        loadLessons();
    }, [activeHocSinh]);

    const handleHocSinhChange = (value: number) => {
        const found = hocSinhs.find(h => h.hocSinhId === value);
        if (found) {
            setActiveHocSinh(found);
            localStorage.setItem('activeHocSinhId', value.toString());
        }
    };

    const getDayLessons = (thu: number) => {
        return lessons.filter(l => l.thu === thu).sort((a, b) => a.tiet - b.tiet);
    };

    const columns = [
        {
            title: 'Tiết',
            dataIndex: 'tiet',
            key: 'tiet',
            width: 80,
            render: (tiet: number) => <Tag color="blue" style={{ fontSize: '14px', padding: '4px 8px' }}>Tiết {tiet}</Tag>
        },
        {
            title: 'Thời gian',
            key: 'time',
            width: 150,
            render: (record: ThoiKhoaBieuDto) => (
                <Space>
                    <ClockCircleOutlined style={{ color: '#8c8c8c' }} />
                    <Text strong>{record.thoiGianBatDau} - {record.thoiGianKetThuc}</Text>
                </Space>
            )
        },
        {
            title: 'Môn học (Tiếng Nga / Dịch Việt)',
            key: 'subject',
            render: (record: ThoiKhoaBieuDto) => (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <Text strong style={{ fontSize: '16px', color: '#1f1f1f' }}>{record.monHocTiengViet || 'Chưa dịch'}</Text>
                    <Text type="secondary" style={{ fontSize: '13px', fontStyle: 'italic' }}>{record.monHocTiengNga}</Text>
                </div>
            )
        },
        {
            title: 'Giáo viên',
            dataIndex: 'giaoVien',
            key: 'giaoVien',
            render: (gv: string) => gv ? (
                <Space><UserOutlined style={{ color: '#8c8c8c' }} /><Text>{gv}</Text></Space>
            ) : '-'
        },
        {
            title: 'Phòng học',
            dataIndex: 'phongHoc',
            key: 'phongHoc',
            render: (phong: string) => phong ? (
                <Space><EnvironmentOutlined style={{ color: '#8c8c8c' }} /><Tag color="volcano">{phong}</Tag></Space>
            ) : '-'
        },
        {
            title: 'Ghi chú',
            dataIndex: 'ghiChu',
            key: 'ghiChu',
            render: (note: string) => note ? <Text type="secondary">{note}</Text> : '-'
        }
    ];

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" tip="Đang tải danh sách học sinh..." />
            </div>
        );
    }

    if (hocSinhs.length === 0) {
        return (
            <div style={{ padding: '24px' }}>
                <Alert message="Không tìm thấy học sinh liên kết" type="warning" showIcon />
            </div>
        );
    }

    const tabItems = [
        { key: '2', label: 'Thứ Hai', children: <Table dataSource={getDayLessons(2)} columns={columns} rowKey="thoiKhoaBieuId" pagination={false} locale={{ emptyText: 'Hôm nay con không có lịch học' }} /> },
        { key: '3', label: 'Thứ Ba', children: <Table dataSource={getDayLessons(3)} columns={columns} rowKey="thoiKhoaBieuId" pagination={false} locale={{ emptyText: 'Hôm nay con không có lịch học' }} /> },
        { key: '4', label: 'Thứ Tư', children: <Table dataSource={getDayLessons(4)} columns={columns} rowKey="thoiKhoaBieuId" pagination={false} locale={{ emptyText: 'Hôm nay con không có lịch học' }} /> },
        { key: '5', label: 'Thứ Năm', children: <Table dataSource={getDayLessons(5)} columns={columns} rowKey="thoiKhoaBieuId" pagination={false} locale={{ emptyText: 'Hôm nay con không có lịch học' }} /> },
        { key: '6', label: 'Thứ Sáu', children: <Table dataSource={getDayLessons(6)} columns={columns} rowKey="thoiKhoaBieuId" pagination={false} locale={{ emptyText: 'Hôm nay con không có lịch học' }} /> },
    ];

    // Xác định thứ hiện tại để active Tab mặc định
    const currentDay = new Date().getDay(); // 0 (CN) -> 6 (T7)
    let defaultActiveKey = '2';
    if (currentDay >= 1 && currentDay <= 5) {
        defaultActiveKey = (currentDay + 1).toString(); // Thứ 2 -> key '2', Thứ 6 -> key '6'
    }

    return (
        <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '90vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}><CalendarOutlined style={{ marginRight: '8px', color: '#1890ff' }} />Thời khóa biểu dịch nghĩa</Title>
                    <Text type="secondary">Xem thời khóa biểu dịch nghĩa tiếng Việt chi tiết của con</Text>
                </div>

                <div style={{ background: '#fff', padding: '8px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Text strong><UserOutlined style={{ marginRight: '6px' }} />Chọn con:</Text>
                    <Select
                        value={activeHocSinh?.hocSinhId}
                        style={{ width: 220 }}
                        onChange={handleHocSinhChange}
                    >
                        {hocSinhs.map(h => (
                            <Option key={h.hocSinhId} value={h.hocSinhId}>
                                {h.hoTen} ({h.lop})
                            </Option>
                        ))}
                    </Select>
                </div>
            </div>

            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                {lessonsLoading ? (
                    <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải thời khóa biểu..." /></div>
                ) : (
                    <Tabs
                        defaultActiveKey={defaultActiveKey}
                        type="card"
                        items={tabItems}
                        style={{ marginBottom: 16 }}
                    />
                )}
            </Card>
        </div>
    );
};

export default Schedule;
