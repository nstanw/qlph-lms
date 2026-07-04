import { Card, Col, Row, Table, Typography, Tag, List } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import { ViewHangChoDto } from "../../../services/pks/dto/pksDtos";
import columns from "./columns";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";

const { Title } = Typography;

const HangCho = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewHangChoDto[]>([]);

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksReportService.getAllHangCho({ limit: 100, start: 0 }); // Lấy top 100 người chờ
            setData(result.items);
        } catch (error) {
            console.error("Lỗi khi lấy dữ liệu hàng chờ:", error);
        } finally {
            setIsLoadding(false);
        }
    };

    useEffect(() => {
        sessionStore.setTitle("Màn hình Hàng chờ (Queue)");
        fetchData();
        
        // Tự động refresh sau mỗi 30 giây
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, [sessionStore]);

    return (
        <Card>
            <Row gutter={[16, 16]}>
                <Col span={24} style={{ textAlign: "center", marginBottom: 20 }}>
                    <Title level={isMobile ? 3 : 2} style={{ color: "#1890ff" }}>DANH SÁCH BỆNH NHÂN ĐANG CHỜ</Title>
                </Col>
                <Col span={24}>
                    {!isMobile ? (
                        <Table
                            loading={isLoadding}
                            columns={columns}
                            dataSource={data}
                            pagination={false}
                            rowKey="lichHenId"
                            bordered
                            size="large"
                            locale={{ emptyText: "Không có bệnh nhân đang chờ" }}
                        />
                    ) : (
                        <List
                            loading={isLoadding}
                            dataSource={data}
                            renderItem={(item, index) => (
                                <List.Item style={{ padding: '8px 0' }}>
                                    <Card 
                                        size="small"
                                        style={{ width: '100%', borderRadius: 12, borderLeft: '8px solid #1890ff' }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ color: '#8c8c8c', fontSize: '12px' }}>STT: {index + 1}</div>
                                                <div style={{ fontSize: '1.2em', fontWeight: 'bold', color: '#1890ff' }}>{item.hoTen}</div>
                                                <div style={{ color: '#595959' }}>{item.tuoi} tuổi • {item.gioHen}</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <Tag color="blue" style={{ fontSize: '14px', padding: '4px 8px', marginBottom: 8 }}>{item.cotHangCho}</Tag>
                                                <div style={{ 
                                                    color: (item.thoiGianChoPhut || 0) > 30 ? "#ff4d4f" : "#52c41a",
                                                    fontWeight: 'bold'
                                                }}>
                                                    Đã chờ {item.thoiGianChoPhut || 0}p
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </List.Item>
                            )}
                        />
                    ) }
                </Col>
            </Row>
        </Card>
    );
});

export default HangCho;
