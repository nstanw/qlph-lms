import React, { useEffect, useState } from 'react';
import { Card, Select, Spin, Alert, Table, Tag, Typography, Space, Row, Col, Statistic } from 'antd';
import { RiseOutlined, FallOutlined, MinusOutlined, UserOutlined, WarningOutlined, PercentageOutlined } from '@ant-design/icons';
import qlphService, { HocSinhDto, DiemSoDto } from '../../../services/qlph/qlphService';

const { Title, Text } = Typography;
const { Option } = Select;

const Grades: React.FC = () => {
    const [hocSinhs, setHocSinhs] = useState<HocSinhDto[]>([]);
    const [activeHocSinh, setActiveHocSinh] = useState<HocSinhDto | null>(null);
    const [grades, setGrades] = useState<DiemSoDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [gradesLoading, setGradesLoading] = useState(false);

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
                console.error("Lỗi khởi tạo điểm số:", err);
            } finally {
                setLoading(false);
            }
        }
        init();
    }, []);

    useEffect(() => {
        if (!activeHocSinh) return;

        async function loadGrades() {
            setGradesLoading(true);
            try {
                const data = await qlphService.getDiemSos(activeHocSinh!.hocSinhId);
                setGrades(data);
            } catch (err) {
                console.error("Lỗi tải bảng điểm:", err);
            } finally {
                setGradesLoading(false);
            }
        }
        loadGrades();
    }, [activeHocSinh]);

    const handleHocSinhChange = (value: number) => {
        const found = hocSinhs.find(h => h.hocSinhId === value);
        if (found) {
            setActiveHocSinh(found);
            localStorage.setItem('activeHocSinhId', value.toString());
        }
    };

    const getTrendIcon = (trend: number) => {
        switch (trend) {
            case 0:
                return <Tag color="error" icon={<FallOutlined />}>Giảm</Tag>;
            case 1:
                return <Tag color="default" icon={<MinusOutlined />}>Ổn định</Tag>;
            case 2:
                return <Tag color="success" icon={<RiseOutlined />}>Tăng</Tag>;
            default:
                return null;
        }
    };

    const columns = [
        {
            title: 'Môn học',
            dataIndex: 'monHoc',
            key: 'monHoc',
            width: 180,
            render: (mon: string) => <Tag color="purple" style={{ fontSize: '13px', padding: '4px 8px' }}>{mon}</Tag>
        },
        {
            title: 'Điểm số',
            dataIndex: 'diem',
            key: 'diem',
            width: 120,
            render: (diem: number) => (
                <Text strong style={{ fontSize: '18px', color: diem >= 8 ? '#52c41a' : diem >= 5 ? '#faad14' : '#ff4d4f' }}>
                    {diem.toFixed(1)}
                </Text>
            )
        },
        {
            title: 'Xu hướng học tập',
            dataIndex: 'xuHuong',
            key: 'xuHuong',
            width: 150,
            render: (trend: number) => getTrendIcon(trend)
        },
        {
            title: 'Nhận xét của giáo viên',
            dataIndex: 'nhanXet',
            key: 'nhanXet',
            render: (note: string) => note ? <Text>{note}</Text> : <Text type="secondary" style={{ fontStyle: 'italic' }}>Chưa có nhận xét</Text>
        },
        {
            title: 'Ngày nhập điểm',
            dataIndex: 'ngayNhap',
            key: 'ngayNhap',
            width: 160,
            render: (date: string) => <Text>{new Date(date).toLocaleDateString('vi-VN')}</Text>
        }
    ];

    // Tính toán thống kê
    const calculateAverage = () => {
        if (grades.length === 0) return 0;
        const sum = grades.reduce((acc, curr) => acc + Number(curr.diem), 0);
        return sum / grades.length;
    };

    const countWarning = grades.filter(g => g.xuHuong === 0).length;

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

    const avg = calculateAverage();

    return (
        <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '90vh' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}><RiseOutlined style={{ marginRight: '8px', color: '#1890ff' }} />Điểm học trình & Cảnh báo sớm</Title>
                    <Text type="secondary">Theo dõi điểm số, đánh giá xu hướng và nhận nhận xét tiếng Việt từ nhà trường</Text>
                </div>

                <div style={{ background: '#fff', padding: '8px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Text strong><UserOutlined style={{ marginRight: '6px' }} />Chọn con:</Text>
                    <Select value={activeHocSinh?.hocSinhId} style={{ width: 220 }} onChange={handleHocSinhChange}>
                        {hocSinhs.map(h => (
                            <Option key={h.hocSinhId} value={h.hocSinhId}>{h.hoTen} ({h.lop})</Option>
                        ))}
                    </Select>
                </div>
            </div>

            {/* Quick Stats Grid */}
            {!gradesLoading && grades.length > 0 && (
                <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
                    <Col xs={24} md={12}>
                        <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                            <Statistic
                                title="Điểm trung bình học kỳ (Tất cả môn)"
                                value={avg}
                                precision={2}
                                valueStyle={{ color: avg >= 8 ? '#3f8600' : avg >= 5 ? '#d4b106' : '#cf1322', fontSize: '28px', fontWeight: 'bold' }}
                                prefix={<PercentageOutlined />}
                                suffix="/ 10"
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={12}>
                        <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                            <Statistic
                                title="Số cảnh báo điểm số giảm sút"
                                value={countWarning}
                                valueStyle={{ color: countWarning > 0 ? '#cf1322' : '#3f8600', fontSize: '28px', fontWeight: 'bold' }}
                                prefix={<WarningOutlined />}
                                suffix=" Môn học"
                            />
                        </Card>
                    </Col>
                </Row>
            )}

            {/* Warnings */}
            {!gradesLoading && countWarning > 0 && (
                <Alert
                    message="Cảnh báo học tập!"
                    description={`Phát hiện con có điểm số đang giảm ở ${countWarning} môn học gần đây. Vui lòng xem kỹ nhận xét của giáo viên để hỗ trợ ôn tập thêm cho con.`}
                    type="error"
                    showIcon
                    style={{ marginBottom: '24px', borderRadius: '8px' }}
                />
            )}

            {/* Main Table Card */}
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                {gradesLoading ? (
                    <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải bảng điểm..." /></div>
                ) : (
                    <Table
                        dataSource={grades}
                        columns={columns}
                        rowKey="diemSoId"
                        pagination={{ pageSize: 10 }}
                        locale={{ emptyText: 'Chưa có thông tin điểm số học kỳ.' }}
                    />
                )}
            </Card>
        </div>
    );
};

export default Grades;
