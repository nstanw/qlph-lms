import { Card, Table, Button, message, List, Row, Col } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { FormOutlined, PhoneOutlined, ClockCircleOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import pksPhieuKhamService from "../../../services/pks/pksPhieuKhamService";
import { ViewLichHenTrongNgayDto } from "../../../services/pks/dto/pksDtos";
import DoChiSoForm from "./components/DoChiSoForm";
import getColumns from "./columns";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import DoChiSoSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";

const DoChiSo = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewLichHenTrongNgayDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([
        { property: "ttlt", value: "TT_P", operator: "eq" }
    ]);
    
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ViewLichHenTrongNgayDto | null>(null);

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
        sessionStore.setTitle("Màn hình Đo chỉ số sinh hiệu");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    const handleSave = async (values: any) => {
        if (!selectedItem) return;
        try {
            await pksPhieuKhamService.createChiSo({
                ...values,
                lichHenId: selectedItem.lichHenId
            });
            message.success("Đã lưu chỉ số sinh hiệu");
            setModalVisible(false);
            fetchData();
        } catch (error) {
            message.error("Lỗi khi lưu dữ liệu");
        }
    };

    const handleInputAction = (record: ViewLichHenTrongNgayDto) => {
        setSelectedItem(record);
        setModalVisible(true);
    };

    return (
        <Card title="Danh sách bệnh nhân chờ đo sinh hiệu">
            <DoChiSoSearchs 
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
                            columns={getColumns(handleInputAction)}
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
                                    <ViewItem item={item} onInput={handleInputAction} />
                                </List.Item>
                            )}
                        />
                    )}
                </Col>
            </Row>
            
            <DoChiSoForm
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onSave={handleSave}
                patientName={selectedItem?.hoTen || ""}
                initialValues={selectedItem}
            />
        </Card>
    );
});

const ViewItem = ({ item, onInput }: { item: ViewLichHenTrongNgayDto, onInput: (item: ViewLichHenTrongNgayDto) => void }) => {
    return (
        <Card 
            size="small"
            style={{ width: '100%', borderRadius: 8 }}
            title={<span style={{ fontWeight: 600 }}>{item.hoTen}</span>}
            extra={<span style={{ color: '#fa8c16' }}>Đợi đo</span>}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span><ClockCircleOutlined /> {item.gioHen}</span>
                <span><PhoneOutlined /> {item.soDienThoai}</span>
            </div>
            <div style={{ marginBottom: 12, color: '#8c8c8c' }}>
                Lý do: {item.lyDoKham}
            </div>
            <Button 
                type="primary" 
                block 
                icon={<FormOutlined />}
                onClick={() => onInput(item)}
            >
                Nhập chỉ số sinh hiệu
            </Button>
        </Card>
    );
};

export default DoChiSo;

