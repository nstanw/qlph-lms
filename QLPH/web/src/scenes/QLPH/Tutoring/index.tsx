import React, { useEffect, useState } from 'react';
import { Card, Select, Spin, Alert, Table, Tag, Button, Tabs, Progress, Row, Col, Space, Typography, Form, Input, Modal, message } from 'antd';
import { PlayCircleOutlined, FileTextOutlined, CompassOutlined, BarChartOutlined, UserOutlined, CalendarOutlined, UploadOutlined, StarOutlined } from '@ant-design/icons';
import qlphService, { HocSinhDto, VideoDto, BaiTapDayThemDto, DinhHuongDto, DanhGiaDto } from '../../../services/qlph/qlphService';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const Tutoring: React.FC = () => {
    const [hocSinhs, setHocSinhs] = useState<HocSinhDto[]>([]);
    const [activeHocSinh, setActiveHocSinh] = useState<HocSinhDto | null>(null);
    const [loading, setLoading] = useState(true);

    // Selected Month for Reports/Personalization (Default current month)
    const [selectedMonth, setSelectedMonth] = useState<string>('2026-07');

    // Data states
    const [videos, setVideos] = useState<VideoDto[]>([]);
    const [homeworks, setHomeworks] = useState<BaiTapDayThemDto[]>([]);
    const [dinhHuong, setDinhHuong] = useState<DinhHuongDto | null>(null);
    const [danhGia, setDanhGia] = useState<DanhGiaDto | null>(null);

    const [videosLoading, setVideosLoading] = useState(false);
    const [hwLoading, setHwLoading] = useState(false);
    const [dinhHuongLoading, setDinhHuongLoading] = useState(false);
    const [danhGiaLoading, setDanhGiaLoading] = useState(false);

    // Modal state for submitting homework
    const [isSubmitModalVisible, setIsSubmitModalVisible] = useState(false);
    const [selectedHw, setSelectedHw] = useState<BaiTapDayThemDto | null>(null);
    const [submitForm] = Form.useForm();
    const [submitting, setSubmitting] = useState(false);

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
                console.error("Lỗi khởi tạo học thêm:", err);
            } finally {
                setLoading(false);
            }
        }
        init();
    }, []);

    useEffect(() => {
        if (!activeHocSinh) return;
        loadVideos();
        loadHomeworks();
        loadDinhHuong();
        loadDanhGia();
    }, [activeHocSinh, selectedMonth]);

    const loadVideos = async () => {
        setVideosLoading(true);
        try {
            const data = await qlphService.getVideos(activeHocSinh!.hocSinhId);
            setVideos(data);
        } catch (err) {
            console.error("Lỗi tải videos:", err);
        } finally {
            setVideosLoading(false);
        }
    };

    const loadHomeworks = async () => {
        setHwLoading(true);
        try {
            const data = await qlphService.getBaiTapDayThems(activeHocSinh!.hocSinhId);
            setHomeworks(data);
        } catch (err) {
            console.error("Lỗi tải bài tập thêm:", err);
        } finally {
            setHwLoading(false);
        }
    };

    const loadDinhHuong = async () => {
        setDinhHuongLoading(true);
        try {
            const data = await qlphService.getDinhHuongCaNhan(activeHocSinh!.hocSinhId, selectedMonth);
            setDinhHuong(data);
        } catch (err) {
            console.error("Lỗi tải định hướng:", err);
        } finally {
            setDinhHuongLoading(false);
        }
    };

    const loadDanhGia = async () => {
        setDanhGiaLoading(true);
        try {
            const data = await qlphService.getDanhGiaPhatTrien(activeHocSinh!.hocSinhId, selectedMonth);
            setDanhGia(data);
        } catch (err) {
            console.error("Lỗi tải đánh giá phát triển:", err);
        } finally {
            setDanhGiaLoading(false);
        }
    };

    const handleHocSinhChange = (value: number) => {
        const found = hocSinhs.find(h => h.hocSinhId === value);
        if (found) {
            setActiveHocSinh(found);
            localStorage.setItem('activeHocSinhId', value.toString());
        }
    };

    const handleMonthChange = (value: string) => {
        setSelectedMonth(value);
    };

    const openSubmitModal = (hw: BaiTapDayThemDto) => {
        setSelectedHw(hw);
        submitForm.setFieldsValue({ filePath: hw.fileNopBai });
        setIsSubmitModalVisible(true);
    };

    const handleHwSubmit = async (values: any) => {
        if (!selectedHw) return;
        setSubmitting(true);
        try {
            await qlphService.nopBaiTapDayThem(selectedHw.baiTapDayThemId, values.filePath);
            message.success("Nộp bài tập học thêm thành công!");
            setIsSubmitModalVisible(false);
            loadHomeworks();
        } catch (err) {
            message.error("Lỗi nộp bài tập!");
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    // Columns for Homework Table
    const getHwStatusTag = (status: number) => {
        switch (status) {
            case 0: return <Tag color="error">Chưa nộp</Tag>;
            case 1: return <Tag color="warning">Đã nộp</Tag>;
            case 2: return <Tag color="success">Đã chấm điểm</Tag>;
            case 3: return <Tag color="volcano">Cần làm lại</Tag>;
            default: return <Tag>Không rõ</Tag>;
        }
    };

    const hwColumns = [
        {
            title: 'Tiêu đề bài tập',
            dataIndex: 'tieuDe',
            key: 'tieuDe',
            width: 200,
            render: (text: string) => <Text strong>{text}</Text>
        },
        {
            title: 'Yêu cầu / Nội dung',
            dataIndex: 'noiDung',
            key: 'noiDung',
            render: (text: string) => <Paragraph ellipsis={{ rows: 2, expandable: true, symbol: 'Xem thêm' }}>{text}</Paragraph>
        },
        {
            title: 'Hạn nộp',
            dataIndex: 'hanNop',
            key: 'hanNop',
            width: 130,
            render: (date: string) => <Text>{new Date(date).toLocaleDateString('vi-VN')}</Text>
        },
        {
            title: 'Trạng thái',
            dataIndex: 'trangThai',
            key: 'trangThai',
            width: 120,
            render: (status: number) => getHwStatusTag(status)
        },
        {
            title: 'Tài liệu giao',
            dataIndex: 'fileGiaoBai',
            key: 'fileGiaoBai',
            width: 130,
            render: (file: string) => file ? <a href={file} target="_blank" rel="noreferrer">Đề bài <FileTextOutlined /></a> : '-'
        },
        {
            title: 'Kết quả',
            key: 'result',
            width: 180,
            render: (record: BaiTapDayThemDto) => (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {record.diemSo !== null && record.diemSo !== undefined ? (
                        <Text strong style={{ color: '#52c41a' }}>Điểm: {record.diemSo.toFixed(1)} <StarOutlined /></Text>
                    ) : null}
                    {record.nhanXetGiaoVien ? (
                        <Text type="secondary" style={{ fontSize: '12px' }}>NX: {record.nhanXetGiaoVien}</Text>
                    ) : null}
                    {record.diemSo === null && !record.nhanXetGiaoVien ? '-' : null}
                </div>
            )
        },
        {
            title: 'Hành động',
            key: 'action',
            width: 120,
            render: (record: BaiTapDayThemDto) => (
                <Button type="primary" size="small" icon={<UploadOutlined />} onClick={() => openSubmitModal(record)}>
                    Nộp bài
                </Button>
            )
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

    // Tabs content
    const tabItems = [
        {
            key: '1',
            label: <span><PlayCircleOutlined /> Video Bài Giảng</span>,
            children: (
                <div>
                    <Title level={4} style={{ marginBottom: '16px' }}>Thư viện Video bài giảng học thêm</Title>
                    {videosLoading ? (
                        <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải danh sách video..." /></div>
                    ) : videos.length === 0 ? (
                        <Text type="secondary">Chưa có video bài giảng nào cho học sinh này.</Text>
                    ) : (
                        <Row gutter={[16, 16]}>
                            {videos.map(v => (
                                <Col xs={24} sm={12} lg={8} key={v.videoId}>
                                    <Card
                                        hoverable
                                        cover={
                                            <div style={{ background: '#001529', height: '140px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '8px 8px 0 0' }}>
                                                <PlayCircleOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
                                            </div>
                                        }
                                        style={{ borderRadius: '12px', overflow: 'hidden' }}
                                    >
                                        <Card.Meta
                                            title={v.tieuDe}
                                            description={
                                                <div>
                                                    <Paragraph ellipsis={{ rows: 2 }} style={{ margin: '8px 0' }}>{v.moTa}</Paragraph>
                                                    <Space style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                                        <Tag color="blue">{v.thoiLuong}</Tag>
                                                        <Text type="secondary" style={{ fontSize: '12px' }}>{new Date(v.ngayHoc).toLocaleDateString('vi-VN')}</Text>
                                                    </Space>
                                                    <div style={{ marginTop: '12px' }}>
                                                        <Button type="primary" block href={v.videoUrl} target="_blank">Xem video</Button>
                                                    </div>
                                                </div>
                                            }
                                        />
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    )}
                </div>
            )
        },
        {
            key: '2',
            label: <span><FileTextOutlined /> Bài Tập Học Thêm</span>,
            children: (
                <div>
                    <Title level={4} style={{ marginBottom: '16px' }}>Danh sách bài tập học thêm cá nhân</Title>
                    {hwLoading ? (
                        <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải danh sách bài tập..." /></div>
                    ) : (
                        <Table
                            dataSource={homeworks}
                            columns={hwColumns}
                            rowKey="baiTapDayThemId"
                            pagination={{ pageSize: 5 }}
                            locale={{ emptyText: 'Chưa có bài tập dạy thêm nào được giao.' }}
                        />
                    )}
                </div>
            )
        },
        {
            key: '3',
            label: <span><CompassOutlined /> Định Hướng Cá Nhân Hóa</span>,
            children: (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <Title level={4} style={{ margin: 0 }}>Lộ trình định hướng mục tiêu tháng {selectedMonth}</Title>
                        <Select value={selectedMonth} style={{ width: 140 }} onChange={handleMonthChange}>
                            <Option value="2026-07">Tháng 07/2026</Option>
                            <Option value="2026-06">Tháng 06/2026</Option>
                        </Select>
                    </div>

                    {dinhHuongLoading ? (
                        <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải thông tin định hướng..." /></div>
                    ) : !dinhHuong ? (
                        <Text type="secondary">Chưa có thông tin định hướng cá nhân hóa của giáo viên cho tháng {selectedMonth}.</Text>
                    ) : (
                        <Row gutter={[16, 16]}>
                            <Col xs={24} md={8}>
                                <Card title="Đánh giá tổng quan mục tiêu" type="inner" style={{ borderRadius: '8px', height: '100%' }}>
                                    <Paragraph><strong>Mục tiêu tháng:</strong></Paragraph>
                                    <Paragraph style={{ background: '#f6ffed', padding: '8px', borderRadius: '4px', borderLeft: '4px solid #52c41a' }}>{dinhHuong.mucTieuThang}</Paragraph>
                                    <Paragraph><strong>Điểm yếu cần khắc phục:</strong></Paragraph>
                                    <Paragraph style={{ background: '#fff2f0', padding: '8px', borderRadius: '4px', borderLeft: '4px solid #ff4d4f' }}>{dinhHuong.diemYeu}</Paragraph>
                                    <Paragraph><strong>Chiến lược học tập:</strong></Paragraph>
                                    <Paragraph style={{ background: '#e6f7ff', padding: '8px', borderRadius: '4px', borderLeft: '4px solid #1890ff' }}>{dinhHuong.chienLuoc}</Paragraph>
                                </Card>
                            </Col>
                            <Col xs={24} md={16}>
                                <Card title="Kế hoạch chi tiết từng tuần" type="inner" style={{ borderRadius: '8px' }}>
                                    <Space direction="vertical" style={{ width: '100%' }} size="middle">
                                        <Card style={{ background: '#fafafa', borderRadius: '6px' }} bodyStyle={{ padding: '12px' }}>
                                            <Title level={5} style={{ margin: 0, color: '#1890ff' }}>Tuần 1</Title>
                                            <Text>{dinhHuong.tuan1 || 'Chưa có nội dung'}</Text>
                                        </Card>
                                        <Card style={{ background: '#fafafa', borderRadius: '6px' }} bodyStyle={{ padding: '12px' }}>
                                            <Title level={5} style={{ margin: 0, color: '#1890ff' }}>Tuần 2</Title>
                                            <Text>{dinhHuong.tuan2 || 'Chưa có nội dung'}</Text>
                                        </Card>
                                        <Card style={{ background: '#fafafa', borderRadius: '6px' }} bodyStyle={{ padding: '12px' }}>
                                            <Title level={5} style={{ margin: 0, color: '#1890ff' }}>Tuần 3</Title>
                                            <Text>{dinhHuong.tuan3 || 'Chưa có nội dung'}</Text>
                                        </Card>
                                        <Card style={{ background: '#fafafa', borderRadius: '6px' }} bodyStyle={{ padding: '12px' }}>
                                            <Title level={5} style={{ margin: 0, color: '#1890ff' }}>Tuần 4</Title>
                                            <Text>{dinhHuong.tuan4 || 'Chưa có nội dung'}</Text>
                                        </Card>
                                    </Space>
                                </Card>
                            </Col>
                        </Row>
                    )}
                </div>
            )
        },
        {
            key: '4',
            label: <span><BarChartOutlined /> Đánh Giá Sự Phát Triển</span>,
            children: (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <Title level={4} style={{ margin: 0 }}>Báo cáo phát triển kỹ năng tháng {selectedMonth}</Title>
                        <Select value={selectedMonth} style={{ width: 140 }} onChange={handleMonthChange}>
                            <Option value="2026-07">Tháng 07/2026</Option>
                            <Option value="2026-06">Tháng 06/2026</Option>
                        </Select>
                    </div>

                    {danhGiaLoading ? (
                        <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải báo cáo phát triển..." /></div>
                    ) : !danhGia ? (
                        <Text type="secondary">Chưa có thông tin đánh giá phát triển của giáo viên cho tháng {selectedMonth}.</Text>
                    ) : (
                        <Row gutter={[16, 16]}>
                            {/* Skills Progress Card */}
                            <Col xs={24} md={12}>
                                <Card title="Chỉ số năng lực & kỹ năng con" type="inner" style={{ borderRadius: '8px' }}>
                                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                <Text strong>Kiến thức chuyên môn</Text>
                                                <Text strong>{danhGia.kienThuc}%</Text>
                                            </div>
                                            <Progress percent={danhGia.kienThuc} status="active" strokeColor="#1890ff" />
                                        </div>
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                <Text strong>Kỹ năng làm bài kiểm tra</Text>
                                                <Text strong>{danhGia.kyNangLamBai}%</Text>
                                            </div>
                                            <Progress percent={danhGia.kyNangLamBai} status="active" strokeColor="#52c41a" />
                                        </div>
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                <Text strong>Khả năng tự học</Text>
                                                <Text strong>{danhGia.tuHoc}%</Text>
                                            </div>
                                            <Progress percent={danhGia.tuHoc} status="active" strokeColor="#faad14" />
                                        </div>
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                <Text strong>Mức độ tập trung trên lớp</Text>
                                                <Text strong>{danhGia.tapTrung}%</Text>
                                            </div>
                                            <Progress percent={danhGia.tapTrung} status="active" strokeColor="#ff4d4f" />
                                        </div>
                                    </Space>
                                </Card>
                            </Col>
                            {/* Teacher Comments Card */}
                            <Col xs={24} md={12}>
                                <Card title="Nhận xét định hướng từ giáo viên" type="inner" style={{ borderRadius: '8px', height: '100%' }}>
                                    <Paragraph><strong>Nhận xét tháng của giáo viên:</strong></Paragraph>
                                    <Paragraph style={{ background: '#fafafa', padding: '12px', borderRadius: '6px', fontSize: '15px' }}>
                                        {danhGia.nhanXetGiaoVien}
                                    </Paragraph>
                                    <Paragraph><strong>Đề xuất chiến lược tháng sau:</strong></Paragraph>
                                    <Paragraph style={{ background: '#e6f7ff', padding: '12px', borderRadius: '6px', borderLeft: '4px solid #1890ff', fontSize: '15px' }}>
                                        {danhGia.deXuatThangSau}
                                    </Paragraph>
                                </Card>
                            </Col>
                        </Row>
                    )}
                </div>
            )
        }
    ];

    return (
        <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '90vh' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}><CompassOutlined style={{ marginRight: '8px', color: '#1890ff' }} />Lớp học thêm cá nhân</Title>
                    <Text type="secondary">Quản lý lộ trình học tập, bài tập, video bài giảng dạy thêm và báo cáo định hướng của con</Text>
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

            {/* Main Tabs Container */}
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                <Tabs
                    defaultActiveKey="1"
                    tabPosition="left"
                    items={tabItems}
                    style={{ minHeight: '500px' }}
                />
            </Card>

            {/* Submit Homework Modal */}
            <Modal
                title="Nộp bài tập học thêm"
                visible={isSubmitModalVisible}
                onCancel={() => setIsSubmitModalVisible(false)}
                footer={null}
                destroyOnClose
            >
                {selectedHw && (
                    <Form form={submitForm} layout="vertical" onFinish={handleHwSubmit}>
                        <div style={{ marginBottom: '16px', background: '#f5f5f5', padding: '12px', borderRadius: '8px' }}>
                            <Text strong>Tên bài tập: </Text> <Text>{selectedHw.tieuDe}</Text>
                            <div style={{ marginTop: '8px' }}>
                                <Text strong>Nội dung: </Text> <Text>{selectedHw.noiDung}</Text>
                            </div>
                        </div>

                        <Form.Item
                            name="filePath"
                            label="Đường dẫn file bài làm (URL)"
                            rules={[{ required: true, message: 'Vui lòng dán link bài làm của con!' }]}
                            extra="Dán liên kết ảnh vở chụp bài làm của con lên đây để nộp cho giáo viên chấm."
                        >
                            <Input placeholder="Ví dụ: http://image-storage.local/hoc-them/bai-lam.jpg" prefix={<UploadOutlined />} />
                        </Form.Item>

                        <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
                            <Space>
                                <Button onClick={() => setIsSubmitModalVisible(false)}>Hủy</Button>
                                <Button type="primary" htmlType="submit" loading={submitting}>Nộp bài</Button>
                            </Space>
                        </Form.Item>
                    </Form>
                )}
            </Modal>
        </div>
    );
};

export default Tutoring;
