import { Button, Card, Col, Row, Table, Space, message, List, Tag } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusOutlined, EditOutlined, PhoneOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksKhachHangService from "../../../services/pks/pksKhachHangService";
import { KhachHangDto } from "../../../services/pks/dto/pksDtos";
import standardColumns from "./columns";
import CreateOrUpdateKhachHang from "./components/CreateOrUpdateKhachHang";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import KhachHangSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";

const KhachHangIndex = observer(() => {
    const { sessionStore } = useStore();
    const navigate = useNavigate();
    const [isMobile] = useWindowResizeMobile(768);
    
    // Local state for list management
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<KhachHangDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([]);
    
    const [modalVisible, setModalVisible] = useState(false);
    const [editingItem, setEditingItem] = useState<KhachHangDto | undefined>();

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksKhachHangService.getAll({
                filter: JSON.stringify(filterDtos),
                limit: pageSize,
                start: skipCount
            });
            setData(result.items);
            setTotal(result.count);
        } catch (error) {
            console.error("Lỗi:", error);
            message.error("Không thể tải danh sách khách hàng");
        } finally {
            setIsLoadding(false);
        }
    };

    useEffect(() => {
        sessionStore.setTitle("Quản lý Khách hàng (Bệnh nhân)");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    const handleEdit = (record: KhachHangDto) => {
        setEditingItem(record);
        setModalVisible(true);
    };

    const handleSave = async (values: any) => {
        try {
            if (editingItem) {
                await pksKhachHangService.update({ ...editingItem, ...values });
                message.success("Cập nhật thành công");
            } else {
                await pksKhachHangService.create(values);
                message.success("Thêm mới thành công");
            }
            setModalVisible(false);
            setEditingItem(undefined);
            fetchData();
        } catch (error) {
            message.error("Số điện thoại có thể đã tồn tại hoặc có lỗi xảy ra");
        }
    };

    const columns = [
        ...standardColumns,
        {
            title: "Thao tác",
            key: "action",
            width: 120,
            align: 'center' as const,
            render: (_: any, record: KhachHangDto) => (
                <Space>
                    <Button 
                        type="primary"
                        ghost
                        icon={<EditOutlined />} 
                        onClick={() => handleEdit(record)} 
                        size="small" 
                        title="Chỉnh sửa"
                    >
                        Sửa
                    </Button>
                    <Button
                        type="default"
                        icon={<PlusOutlined />}
                        onClick={() => {
                            navigate(`/pks/dat-lich?phone=${record.soDienThoai}`);
                        }}
                        size="small"
                        title="Đặt lịch hẹn"
                        style={{ borderColor: '#52c41a', color: '#52c41a' }}
                    >
                        Đặt lịch
                    </Button>
                </Space>
            ),
        }
    ];

    return (
        <Card>
            <KhachHangSearchs
                handleSubmit={(filters) => {
                    setSkipCount(0);
                    setFilterDtos(filters);
                }}
            />
            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                <Col span={24} style={{ textAlign: "left", marginBottom: 16 }}>
                    <Space>
                        <Button type="primary" ghost icon={<PlusOutlined />} onClick={() => {
                            setEditingItem(undefined);
                            setModalVisible(true);
                        }} block={isMobile}>
                            Khách hàng mới
                        </Button>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => {
                            navigate("/pks/dat-lich");
                        }} block={isMobile}>
                            Thêm lịch hẹn (Khách chưa lưu)
                        </Button>
                    </Space>
                </Col>
                <Col span={24}>
                    {!isMobile ? (
                        <Table
                            loading={isLoadding}
                            columns={columns}
                            dataSource={data}
                            pagination={{
                                total: total,
                                pageSize: pageSize,
                                current: (skipCount / pageSize) + 1,
                                showSizeChanger: true,
                                onChange: (page, size) => {
                                    setPageSize(size);
                                    setSkipCount((page - 1) * size);
                                }
                            }}
                            rowKey="khachHangId"
                            bordered
                            scroll={{ x: 'max-content' }}
                        />
                    ) : (
                        <List
                            loading={isLoadding}
                            dataSource={data}
                            pagination={{
                                total: total,
                                pageSize: pageSize,
                                current: (skipCount / pageSize) + 1,
                                simple: true,
                                onChange: (page, size) => {
                                    setPageSize(size);
                                    setSkipCount((page - 1) * size);
                                }
                            }}
                            renderItem={item => (
                                <List.Item style={{ padding: '8px 0' }}>
                                    <Card 
                                        size="small"
                                        style={{ width: '100%', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                                        title={<span style={{ fontWeight: 600, color: '#1890ff' }}>{item.hoTen}</span>}
                                        extra={
                                            <Button 
                                                type="text" 
                                                icon={<EditOutlined />} 
                                                onClick={() => handleEdit(item)}
                                                style={{ color: '#1890ff' }}
                                            />
                                        }
                                    >
                                        <div style={{ marginBottom: 4 }}>
                                            <PhoneOutlined style={{ marginRight: 8, color: '#52c41a' }} />
                                            {item.soDienThoai}
                                        </div>
                                        <div style={{ marginBottom: 4 }}>
                                            <Tag color="cyan">{item.gioiTinh}</Tag>
                                            <span style={{ color: '#8c8c8c' }}>• {item.ngaySinh}</span>
                                        </div>
                                        <div>
                                            <EnvironmentOutlined style={{ marginRight: 8, color: '#ff4d4f' }} />
                                            <span style={{ fontSize: '0.9em' }}>{item.diaChi}</span>
                                        </div>
                                    </Card>
                                </List.Item>
                            )}
                        />
                    )}
                </Col>
            </Row>

            <CreateOrUpdateKhachHang
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onSave={handleSave}
                initialValues={editingItem}
            />
        </Card>
    );
});

export default KhachHangIndex;
