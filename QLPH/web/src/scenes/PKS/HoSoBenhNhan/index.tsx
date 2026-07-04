import { Card, Table, Row, Col, List, Tag } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { CalendarOutlined, SolutionOutlined, DollarOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import { ViewHoSoBenhNhanDto } from "../../../services/pks/dto/pksDtos";
import columns from "./columns";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import HoSoSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";

const HoSoBenhNhan = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewHoSoBenhNhanDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([]);

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksReportService.getAllHoSoBenhNhan({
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
        sessionStore.setTitle("Hồ sơ bệnh án & Lịch sử khám");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    return (
        <Card title="Danh sách hồ sơ bệnh nhân qua các thời kỳ">
            <HoSoSearchs 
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
                            rowKey={(record) => `${record.khachHangId}-${record.lichHenId}`}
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
                                <List.Item style={{ padding: '12px 0' }}>
                                    <Card 
                                        size="small"
                                        style={{ width: '100%', borderLeft: '4px solid #722ed1', borderRadius: '0px 8px 8px 0px' }}
                                        title={
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontWeight: 600 }}>{item.hoTen}</span>
                                                <Tag color="purple">Lần {item.lanKhamThuN}</Tag>
                                            </div>
                                        }
                                    >
                                        <div style={{ marginBottom: 8 }}>
                                            <CalendarOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                                            <b>Ngày khám:</b> {item.ngayHen}
                                        </div>
                                        <div style={{ marginBottom: 8 }}>
                                            <SolutionOutlined style={{ marginRight: 8, color: '#faad14' }} />
                                            <b>Lý do:</b> {item.lyDoKham}
                                        </div>
                                        <div style={{ marginBottom: 8, padding: '8px', background: '#f5f5f5', borderRadius: 4 }}>
                                            <b>Chẩn đoán:</b> {item.chanDoan}
                                        </div>
                                        <div style={{ textAlign: 'right', fontWeight: 600, color: '#f5222d' }}>
                                            <DollarOutlined style={{ marginRight: 4 }} />
                                            {item.tongTien > 0 ? `${item.tongTien.toLocaleString()}đ` : 'Chưa thanh toán'}
                                        </div>
                                    </Card>
                                </List.Item>
                            )}
                        />
                    )}
                </Col>
            </Row>
        </Card>
    );
});

export default HoSoBenhNhan;

