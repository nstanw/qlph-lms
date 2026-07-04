import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Select, Alert, Space, Typography, Spin, Divider, Badge } from 'antd';
import { CalendarOutlined, BookOutlined, AlertOutlined, TrophyOutlined, BellOutlined, UserOutlined } from '@ant-design/icons';
import qlphService, { HocSinhDto, DashboardSummaryDto } from '../../../services/qlph/qlphService';

const { Title, Text } = Typography;
const { Option } = Select;

const Dashboard: React.FC = () => {
    const [hocSinhs, setHocSinhs] = useState<HocSinhDto[]>([]);
    const [activeHocSinh, setActiveHocSinh] = useState<HocSinhDto | null>(null);
    const [summary, setSummary] = useState<DashboardSummaryDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [summaryLoading, setSummaryLoading] = useState(false);

    useEffect(() => {
        async function init() {
            try {
                const list = await qlphService.getHocSinhsOfPhuHuynh();
                setHocSinhs(list);
                if (list.length > 0) {
                    const savedId = localStorage.getItem('activeHocSinhId');
                    const found = list.find(h => h.hocSinhId.toString() === savedId);
                    const active = found || list[0];
                    setActiveHocSinh(active);
                    localStorage.setItem('activeHocSinhId', active.hocSinhId.toString());
                }
            } catch (err) {
                console.error("Lỗi khởi tạo Dashboard phụ huynh:", err);
            } finally {
                setLoading(false);
            }
        }
        init();
    }, []);

    useEffect(() => {
        if (!activeHocSinh) return;

        async function loadSummary() {
            setSummaryLoading(true);
            try {
                const data = await qlphService.getDashboardSummary(activeHocSinh!.hocSinhId);
                setSummary(data);
            } catch (err) {
                console.error("Lỗi tải thông tin tổng quan học sinh:", err);
            } finally {
                setSummaryLoading(false);
            }
        }
        loadSummary();
    }, [activeHocSinh]);

    const handleHocSinhChange = (value: number) => {
        const found = hocSinhs.find(h => h.hocSinhId === value);
        if (found) {
            setActiveHocSinh(found);
            localStorage.setItem('activeHocSinhId', value.toString());
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" tip="Đang tải dữ liệu phụ huynh..." />
            </div>
        );
    }

    if (hocSinhs.length === 0) {
        return (
            <div style={{ padding: '24px' }}>
                <Alert
                    message="Không tìm thấy thông tin con em"
                    description="Tài khoản của bạn chưa được liên kết với bất kỳ hồ sơ học sinh nào trong hệ thống. Vui lòng liên hệ với Quản trị viên để được hỗ trợ."
                    type="warning"
                    showIcon
                />
            </div>
        );
    }

    return (
        <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '90vh' }}>
            {/* Header Area */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
                <div>
                    <Title level={2} style={{ margin: 0, color: '#141414' }}>Cổng thông tin Phụ huynh</Title>
                    <Text type="secondary">Theo dõi tình hình học tập và phát triển của con em tại đây</Text>
                </div>

                <div style={{ background: '#fff', padding: '8px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Text strong><UserOutlined style={{ marginRight: '6px' }} />Chọn con:</Text>
                    <Select
                        value={activeHocSinh?.hocSinhId}
                        style={{ width: 220 }}
                        onChange={handleHocSinhChange}
                        dropdownMatchSelectWidth={false}
                    >
                        {hocSinhs.map(h => (
                            <Option key={h.hocSinhId} value={h.hocSinhId}>
                                {h.hoTen} ({h.lop})
                            </Option>
                        ))}
                    </Select>
                </div>
            </div>

            {/* Student Info Card */}
            {activeHocSinh && (
                <Card style={{ marginBottom: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)', border: 'none' }}>
                    <Row gutter={[16, 16]} align="middle">
                        <Col xs={24} md={18}>
                            <div style={{ color: '#fff' }}>
                                <Title level={3} style={{ color: '#fff', margin: '0 0 8px 0' }}>Học sinh: {activeHocSinh.hoTen}</Title>
                                <Space split={<Divider type="vertical" style={{ borderColor: 'rgba(255,255,255,0.3)' }} />} style={{ flexWrap: 'wrap' }}>
                                    <Text style={{ color: '#fff' }}><strong>Ngày sinh:</strong> {new Date(activeHocSinh.ngaySinh).toLocaleDateString('vi-VN')}</Text>
                                    <Text style={{ color: '#fff' }}><strong>Giới tính:</strong> {activeHocSinh.gioiTinh}</Text>
                                    <Text style={{ color: '#fff' }}><strong>Lớp:</strong> {activeHocSinh.lop}</Text>
                                    <Text style={{ color: '#fff' }}><strong>Trường:</strong> {activeHocSinh.truong}</Text>
                                </Space>
                            </div>
                        </Col>
                        <Col xs={24} md={6} style={{ textAlign: 'right' }}>
                            <Badge status="processing" text={<Text style={{ color: '#fff', fontSize: '16px' }}>Đang học kỳ</Text>} />
                        </Col>
                    </Row>
                </Card>
            )}

            {/* Main Dashboard Stats */}
            {summaryLoading ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                    <Spin tip="Đang tải dữ liệu tổng quan..." />
                </div>
            ) : (
                summary && (
                    <Row gutter={[16, 16]}>
                        {/* Stats Cards */}
                        <Col xs={24} sm={12} lg={6}>
                            <Card hoverable style={{ borderRadius: '12px', borderLeft: '5px solid #1890ff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <Text type="secondary" style={{ fontSize: '14px' }}>Lịch học hôm nay</Text>
                                        <Title level={3} style={{ margin: '8px 0 0 0' }}>{summary.thoiKhoaBieuHomNay} Tiết</Title>
                                    </div>
                                    <CalendarOutlined style={{ fontSize: '32px', color: '#1890ff' }} />
                                </div>
                            </Card>
                        </Col>

                        <Col xs={24} sm={12} lg={6}>
                            <Card hoverable style={{ borderRadius: '12px', borderLeft: '5px solid #ff4d4f', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <Text type="secondary" style={{ fontSize: '14px' }}>Bài tập cần nộp</Text>
                                        <Title level={3} style={{ margin: '8px 0 0 0', color: summary.baiTapCanNop > 0 ? '#ff4d4f' : 'inherit' }}>
                                            {summary.baiTapCanNop} Bài
                                        </Title>
                                    </div>
                                    <BookOutlined style={{ fontSize: '32px', color: '#ff4d4f' }} />
                                </div>
                            </Card>
                        </Col>

                        <Col xs={24} sm={12} lg={6}>
                            <Card hoverable style={{ borderRadius: '12px', borderLeft: '5px solid #faad14', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <Text type="secondary" style={{ fontSize: '14px' }}>Kiểm tra sắp tới</Text>
                                        <Title level={3} style={{ margin: '8px 0 0 0' }}>{summary.kiemTraSapToi} Bài</Title>
                                    </div>
                                    <AlertOutlined style={{ fontSize: '32px', color: '#faad14' }} />
                                </div>
                            </Card>
                        </Col>

                        <Col xs={24} sm={12} lg={6}>
                            <Card hoverable style={{ borderRadius: '12px', borderLeft: '5px solid #52c41a', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <Text type="secondary" style={{ fontSize: '14px' }}>ĐTB Mới nhất</Text>
                                        <Title level={3} style={{ margin: '8px 0 0 0', color: '#52c41a' }}>
                                            {summary.diemTrungBinhMoi ? `${summary.diemTrungBinhMoi.toFixed(1)} / 10` : 'Chưa có'}
                                        </Title>
                                    </div>
                                    <TrophyOutlined style={{ fontSize: '32px', color: '#52c41a' }} />
                                </div>
                            </Card>
                        </Col>

                        {/* Warnings & Alerts */}
                        {summary.coCanhBaoDiemGiam && (
                            <Col span={24}>
                                <Alert
                                    message="Cảnh báo học tập sớm"
                                    description="Hệ thống phát hiện con có kết quả điểm số mới nhập có xu hướng giảm. Phụ huynh vui lòng kiểm tra bảng điểm chi tiết môn học để kịp thời hỗ trợ định hướng."
                                    type="error"
                                    showIcon
                                    style={{ borderRadius: '8px' }}
                                />
                            </Col>
                        )}

                        {/* Notifications (Nhắc lịch) */}
                        <Col span={24} style={{ marginTop: '8px' }}>
                            <Card title={<span><BellOutlined style={{ marginRight: '8px', color: '#1890ff' }} />Thông báo nhắc lịch học & kiểm tra</span>} style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                                {summary.thongBaoNhacLich.length === 0 ? (
                                    <Text type="secondary">Hiện không có thông báo nhắc nhở lịch học hay lịch thi khẩn cấp nào cho học sinh này.</Text>
                                ) : (
                                    <Space direction="vertical" style={{ width: '100%' }} size="middle">
                                        {summary.thongBaoNhacLich.map((notif, index) => (
                                            <Alert
                                                key={index}
                                                message={notif}
                                                type="warning"
                                                showIcon
                                                style={{ borderRadius: '6px' }}
                                            />
                                        ))}
                                    </Space>
                                )}
                            </Card>
                        </Col>
                    </Row>
                )
            )}
        </div>
    );
};

export default Dashboard;
