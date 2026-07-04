import { Button, Card, Col, Row, Table, Space, Popconfirm, message, List, Tag } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { PlusOutlined, EditOutlined, DeleteOutlined, DollarOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksDichVuService from "../../../services/pks/pksDichVuService";
import { DichVuDto } from "../../../services/pks/dto/pksDtos";
import getColumns from "./columns";
import CreateOrUpdateDichVu from "./components/CreateOrUpdateDichVu";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import DichVuSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";

const DanhMucDichVu = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    
    // Local state for list management
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<DichVuDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([]);
    
    const [modalVisible, setModalVisible] = useState(false);
    const [editingItem, setEditingItem] = useState<DichVuDto | undefined>();

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksDichVuService.getAll({
                filter: JSON.stringify(filterDtos),
                limit: pageSize,
                start: skipCount
            });
            setData(result.items);
            setTotal(result.count);
        } catch (error) {
            console.error("Lỗi:", error);
        } finally {
            setIsLoadding(false);
        }
    };

    useEffect(() => {
        sessionStore.setTitle("Quản lý Danh mục Dịch vụ");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    const handleEdit = (record: DichVuDto) => {
        setEditingItem(record);
        setModalVisible(true);
    };

    const handleDelete = async (id: number) => {
        try {
            await pksDichVuService.delete(id);
            message.success("Đã xóa dịch vụ");
            fetchData();
        } catch (error) {
            message.error("Không thể xóa dịch vụ này");
        }
    };

    const handleSave = async (values: any) => {
        try {
            if (editingItem) {
                await pksDichVuService.update({ ...editingItem, ...values });
                message.success("Cập nhật thành công");
            } else {
                await pksDichVuService.create(values);
                message.success("Thêm mới thành công");
            }
            setModalVisible(false);
            setEditingItem(undefined);
            fetchData();
        } catch (error) {
            message.error("Có lỗi xảy ra khi lưu");
        }
    };

    const columns = [
        ...getColumns(handleEdit, handleDelete),
        {
            title: "Thao tác",
            key: "action",
            width: 180,
            align: 'center' as const,
            render: (_: any, record: DichVuDto) => (
                <Space>
                    <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" type="primary" ghost>Sửa</Button>
                    <Popconfirm title="Xác nhận xóa?" onConfirm={() => handleDelete(record.dichVuId)}>
                        <Button icon={<DeleteOutlined />} danger size="small">Xóa</Button>
                    </Popconfirm>
                </Space>
            ),
        }
    ];

    return (
        <Card>
            <DichVuSearchs 
                handleSubmit={(filters) => {
                    setSkipCount(0);
                    setFilterDtos(filters);
                }}
            />
            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                <Col span={24} style={{ textAlign: "left", marginBottom: 16 }}>
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => {
                        setEditingItem(undefined);
                        setModalVisible(true);
                    }} block={isMobile}>
                        Thêm mới
                    </Button>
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
                            rowKey="dichVuId"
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
                                        style={{ width: '100%', borderRadius: 8 }}
                                        title={<span style={{ fontWeight: 600 }}>{item.tenDichVu}</span>}
                                        extra={
                                            <Space>
                                                <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(item)} />
                                                <Popconfirm title="Xóa?" onConfirm={() => handleDelete(item.dichVuId)}>
                                                    <Button size="small" icon={<DeleteOutlined />} danger />
                                                </Popconfirm>
                                            </Space>
                                        }
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Tag color="cyan">{item.nhomDichVu || 'Dịch vụ'}</Tag>
                                            <span style={{ fontWeight: 'bold', color: '#52c41a', fontSize: '1.1em' }}>
                                                <DollarOutlined /> {item.donGia?.toLocaleString()} đ
                                            </span>
                                        </div>
                                    </Card>
                                </List.Item>
                            )}
                        />
                    )}
                </Col>
            </Row>

            <CreateOrUpdateDichVu
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onSave={handleSave}
                initialValues={editingItem}
            />
        </Card>
    );
});

export default DanhMucDichVu;

