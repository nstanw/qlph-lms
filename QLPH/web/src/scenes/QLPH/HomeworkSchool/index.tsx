import React, { useEffect, useState } from 'react';
import { Card, Select, Spin, Alert, Table, Tag, Button, Modal, Form, Input, Radio, Typography, Space, message } from 'antd';
import { BookOutlined, UserOutlined, CalendarOutlined, CheckCircleOutlined, SyncOutlined, ClockCircleOutlined, UploadOutlined } from '@ant-design/icons';
import qlphService, { HocSinhDto, BaiTapTruongDto } from '../../../services/qlph/qlphService';

const { Title, Text } = Typography;
const { Option } = Select;

const HomeworkSchool: React.FC = () => {
    const [hocSinhs, setHocSinhs] = useState<HocSinhDto[]>([]);
    const [activeHocSinh, setActiveHocSinh] = useState<HocSinhDto | null>(null);
    const [homeworks, setHomeworks] = useState<BaiTapTruongDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [hwLoading, setHwLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState<number | undefined>(undefined);

    // Modal state
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedHw, setSelectedHw] = useState<BaiTapTruongDto | null>(null);
    const [form] = Form.useForm();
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
                console.error("Lỗi khởi tạo bài tập:", err);
            } finally {
                setLoading(false);
            }
        }
        init();
    }, []);

    useEffect(() => {
        if (!activeHocSinh) return;
        loadHomeworks();
    }, [activeHocSinh, filterStatus]);

    const loadHomeworks = async () => {
        setHwLoading(true);
        try {
            const data = await qlphService.getBaiTapTruongs(activeHocSinh!.hocSinhId, filterStatus);
            setHomeworks(data);
        } catch (err) {
            console.error("Lỗi tải danh sách bài tập:", err);
        } finally {
            setHwLoading(false);
        }
    };

    const handleHocSinhChange = (value: number) => {
        const found = hocSinhs.find(h => h.hocSinhId === value);
        if (found) {
            setActiveHocSinh(found);
            localStorage.setItem('activeHocSinhId', value.toString());
        }
    };

    const handleFilterChange = (value: string) => {
        if (value === 'all') {
            setFilterStatus(undefined);
        } else {
            setFilterStatus(parseInt(value));
        }
    };

    const openUpdateModal = (hw: BaiTapTruongDto) => {
        setSelectedHw(hw);
        form.setFieldsValue({
            trangThai: hw.trangThai,
            fileDinhKem: hw.fileDinhKem
        });
        setIsModalVisible(true);
    };

    const handleUpdate = async (values: any) => {
        if (!selectedHw) return;
        setSubmitting(true);
        try {
            await qlphService.updateTrangThaiBaiTapTruong(
                selectedHw.baiTapTruongId,
                values.trangThai,
                values.fileDinhKem
            );
            message.success("Cập nhật trạng thái bài tập thành công!");
            setIsModalVisible(false);
            loadHomeworks();
        } catch (err) {
            message.error("Lỗi cập nhật bài tập!");
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusTag = (status: number) => {
        switch (status) {
            case 0:
                return <Tag color="error" icon={<ClockCircleOutlined />}>Chưa xong</Tag>;
            case 1:
                return <Tag color="warning" icon={<SyncOutlined spin />}>Đang làm</Tag>;
            case 2:
                return <Tag color="success" icon={<CheckCircleOutlined />}>Đã xong</Tag>;
            default:
                return <Tag>Không rõ</Tag>;
        }
    };

    const columns = [
        {
            title: 'Môn học',
            dataIndex: 'monHoc',
            key: 'monHoc',
            width: 150,
            render: (mon: string) => <Tag color="purple" style={{ fontSize: '13px' }}>{mon}</Tag>
        },
        {
            title: 'Nội dung bài tập (Gốc Nga / Dịch Việt)',
            key: 'content',
            render: (record: BaiTapTruongDto) => (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <Text strong style={{ color: '#1f1f1f' }}>{record.noiDungDich || 'Chưa có bản dịch'}</Text>
                    <Text type="secondary" style={{ fontSize: '13px', fontStyle: 'italic' }}>{record.noiDungGoc}</Text>
                </div>
            )
        },
        {
            title: 'Hạn nộp',
            dataIndex: 'hanNop',
            key: 'hanNop',
            width: 150,
            render: (date: string) => (
                <Space>
                    <CalendarOutlined style={{ color: '#8c8c8c' }} />
                    <Text>{new Date(date).toLocaleDateString('vi-VN')} {new Date(date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</Text>
                </Space>
            )
        },
        {
            title: 'Trạng thái',
            dataIndex: 'trangThai',
            key: 'trangThai',
            width: 120,
            render: (status: number) => getStatusTag(status)
        },
        {
            title: 'Tệp đính kèm',
            dataIndex: 'fileDinhKem',
            key: 'fileDinhKem',
            width: 150,
            render: (file: string) => file ? (
                <a href={file} target="_blank" rel="noreferrer"><Text copyable>{file.substring(file.lastIndexOf('/') + 1) || 'Link tệp'}</Text></a>
            ) : '-'
        },
        {
            title: 'Hành động',
            key: 'action',
            width: 130,
            render: (record: BaiTapTruongDto) => (
                <Button type="primary" size="small" onClick={() => openUpdateModal(record)}>
                    Cập nhật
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

    return (
        <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '90vh' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}><BookOutlined style={{ marginRight: '8px', color: '#1890ff' }} />Bài tập trường phổ thông Nga</Title>
                    <Text type="secondary">Theo dõi, dịch nghĩa và cập nhật tiến độ nộp bài tập trường của con</Text>
                </div>

                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{ background: '#fff', padding: '8px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Text strong><UserOutlined />Chọn con:</Text>
                        <Select value={activeHocSinh?.hocSinhId} style={{ width: 200 }} onChange={handleHocSinhChange}>
                            {hocSinhs.map(h => (
                                <Option key={h.hocSinhId} value={h.hocSinhId}>{h.hoTen}</Option>
                            ))}
                        </Select>
                    </div>

                    <div style={{ background: '#fff', padding: '8px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Text strong>Lọc trạng thái:</Text>
                        <Select defaultValue="all" style={{ width: 140 }} onChange={handleFilterChange}>
                            <Option value="all">Tất cả</Option>
                            <Option value="0">Chưa xong</Option>
                            <Option value="1">Đang làm</Option>
                            <Option value="2">Đã xong</Option>
                        </Select>
                    </div>
                </div>
            </div>

            {/* Table Card */}
            <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                {hwLoading ? (
                    <div style={{ textAlign: 'center', padding: '30px' }}><Spin tip="Đang tải danh sách bài tập..." /></div>
                ) : (
                    <Table
                        dataSource={homeworks}
                        columns={columns}
                        rowKey="baiTapTruongId"
                        pagination={{ pageSize: 10 }}
                        locale={{ emptyText: 'Không tìm thấy bài tập nào.' }}
                    />
                )}
            </Card>

            {/* Update Modal */}
            <Modal
                title="Cập nhật tiến độ bài tập"
                visible={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
                destroyOnClose
            >
                {selectedHw && (
                    <Form form={form} layout="vertical" onFinish={handleUpdate}>
                        <div style={{ marginBottom: '16px', background: '#f5f5f5', padding: '12px', borderRadius: '8px' }}>
                            <Text strong>Môn học: </Text> <Tag color="purple">{selectedHw.monHoc}</Tag>
                            <div style={{ marginTop: '8px' }}>
                                <Text strong>Nội dung: </Text>
                                <Text>{selectedHw.noiDungDich || selectedHw.noiDungGoc}</Text>
                            </div>
                        </div>

                        <Form.Item name="trangThai" label="Trạng thái" rules={[{ required: true }]}>
                            <Radio.Group>
                                <Radio value={0}>Chưa xong</Radio>
                                <Radio value={1}>Đang làm</Radio>
                                <Radio value={2}>Đã xong</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item
                            name="fileDinhKem"
                            label="Đường dẫn tệp/ảnh vở bài tập (URL)"
                            extra="Dán liên kết ảnh vở chụp bài làm của con lên đây để nộp bài."
                        >
                            <Input placeholder="Ví dụ: http://image-storage.local/baitap/con-cung.jpg" prefix={<UploadOutlined />} />
                        </Form.Item>

                        <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
                            <Space>
                                <Button onClick={() => setIsModalVisible(false)}>Hủy</Button>
                                <Button type="primary" htmlType="submit" loading={submitting}>Cập nhật</Button>
                            </Space>
                        </Form.Item>
                    </Form>
                )}
            </Modal>
        </div>
    );
};

export default HomeworkSchool;
