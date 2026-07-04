import { Card, Table, message, Row, Col, List, Button, Tag, Modal } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { DollarCircleOutlined, UserOutlined, FileTextOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import pksThanhToanService from "../../../services/pks/pksThanhToanService";
import { ViewThanhToanDto } from "../../../services/pks/dto/pksDtos";
import getColumns from "./columns";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import ThanhToanSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";

const { confirm } = Modal;

const ThanhToan = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewThanhToanDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([]);

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksReportService.getAllThanhToan({
                filter: JSON.stringify(filterDtos),
                limit: pageSize,
                start: skipCount
            });
            setData(result.items);
            setTotal(result.count);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoadding(false);
        }
    };

    useEffect(() => {
        sessionStore.setTitle("Màn hình Thanh toán - Thu ngân");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    const handlePay = (id: number) => {
        confirm({
            title: 'Xác nhận thu tiền',
            icon: <ExclamationCircleOutlined />,
            content: 'Bạn có chắc chắn đã nhận đủ tiền và muốn xác nhận thanh toán cho hóa đơn này?',
            okText: 'Xác nhận',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    await pksThanhToanService.processThanhToan(id);
                    message.success("Đã hoàn tất thanh toán hóa đơn");
                    fetchData();
                } catch (error) {
                    message.error("Lỗi khi xử lý thanh toán");
                }
            },
        });
    };

    return (
        <Card title="Danh sách hóa đơn chờ thanh toán">
            <ThanhToanSearchs 
                handleSubmit={(filters) => {
                    setSkipCount(0);
                    setFilterDtos(filters);
                }}
            />
            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                <Col span={24}>
                    {!isMobile ? (
                        <Table
                            loading={isLoadding}
                            columns={getColumns(handlePay)}
                            dataSource={data}
                            rowKey="thanhToanId"
                            bordered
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
                                    <ViewItem item={item} onPay={handlePay} />
                                </List.Item>
                            )}
                        />
                    )}
                </Col>
            </Row>
        </Card>
    );
});

const ViewItem = ({ item, onPay }: { item: ViewThanhToanDto, onPay: (id: number) => void }) => {
    return (
        <Card 
            size="small"
            style={{ width: '100%', borderRadius: 8, borderTop: '4px solid #fadb14' }}
            title={<span style={{ fontWeight: 600 }}><UserOutlined /> {item.hoTen}</span>}
            extra={<Tag color="gold">Chờ thu</Tag>}
        >
            <div style={{ marginBottom: 8 }}>
                <FileTextOutlined style={{ marginRight: 8 }} />
                <b>SĐT:</b> {item.soDienThoai}
            </div>
            <div style={{ marginBottom: 16, fontSize: '1.2em', color: '#f5222d', fontWeight: 'bold', textAlign: 'center' }}>
                {item.tongTien?.toLocaleString()} đ
            </div>
            <Button 
                type="primary" 
                block 
                size="large"
                icon={<DollarCircleOutlined />}
                style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
                onClick={() => onPay(item.thanhToanId)}
            >
                Xác nhận thanh toán
            </Button>
        </Card>
    );
};

export default ThanhToan;

