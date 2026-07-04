import { Card, Col, Row, Table, message, List, Tag, Button, Space } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { PhoneOutlined, CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import pksLichHenService from "../../../services/pks/pksLichHenService";
import { ViewLichHenTrongNgayDto } from "../../../services/pks/dto/pksDtos";
import getColumns from "./columns";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import LichHenSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";
import dayjs from "dayjs";

const DanhSachLichHen = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewLichHenTrongNgayDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([
        { property: "ngayhen", value: dayjs().format("YYYY-MM-DD"), operator: "eq" }
    ]);

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksReportService.getAllLichHenTrongNgay({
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
        sessionStore.setTitle("Danh sách Lịch hẹn khám bệnh");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    const handleCheckIn = async (id: number) => {
        try {
            await pksLichHenService.checkIn(id);
            message.success("Đã tiếp nhận bệnh nhân thành công");
            fetchData();
        } catch (error) {
            message.error("Lỗi khi tiếp nhận");
        }
    };

    const handleCancel = async (id: number) => {
        try {
            await pksLichHenService.cancel(id);
            message.success("Đã hủy lịch hẹn");
            fetchData();
        } catch (error) {
            message.error("Lỗi khi hủy lịch");
        }
    };

    const getStatusColor = (ttpl: string) => {
        if (ttpl === "TT_P") return "orange";
        if (ttpl === "TT_A") return "green";
        if (ttpl === "TT_R") return "red";
        return "blue";
    };

    const getStatusLabel = (ttpl: string) => {
        if (ttpl === "TT_P") return "Chờ tiếp nhận";
        if (ttpl === "TT_A") return "Đã tiếp nhận";
        if (ttpl === "TT_R") return "Đã hủy";
        return "Chưa xác định";
    };

    return (
        <Card title="Danh sách lịch hẹn trong ngày">
            <LichHenSearchs 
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
                            columns={getColumns(handleCheckIn, handleCancel)}
                            dataSource={data}
                            rowKey="lichHenId"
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
                                    <Card 
                                        size="small"
                                        style={{ width: '100%', borderRadius: 8 }}
                                        title={
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span><b>{item.gioHen}</b> - {item.hoTen}</span>
                                                <Tag color={getStatusColor(item.ttpl)}>{getStatusLabel(item.ttpl)}</Tag>
                                            </div>
                                        }
                                    >
                                        <div style={{ marginBottom: 4 }}>
                                            <PhoneOutlined style={{ marginRight: 8, color: '#52c41a' }} />
                                            {item.soDienThoai}
                                        </div>
                                        <div style={{ marginBottom: 12, color: '#8c8c8c' }}>
                                            Lý do: {item.lyDoKham}
                                        </div>
                                        
                                        {item.ttpl === "TT_P" && (
                                            <div style={{ display: 'flex', gap: 8 }}>
                                                <Button 
                                                    type="primary" 
                                                    block 
                                                    icon={<CheckCircleOutlined />}
                                                    onClick={() => handleCheckIn(item.lichHenId)}
                                                >
                                                    Tiếp nhận
                                                </Button>
                                                <Button 
                                                    danger 
                                                    block 
                                                    icon={<CloseCircleOutlined />}
                                                    onClick={() => handleCancel(item.lichHenId)}
                                                >
                                                    Hủy
                                                </Button>
                                            </div>
                                        )}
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

export default DanhSachLichHen;

