import { Card, Table, Button, message, Drawer, Descriptions, List, Row, Col, Form, Modal } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import { ClockCircleOutlined, RightCircleOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import pksPhieuKhamService from "../../../services/pks/pksPhieuKhamService";
import { ViewLichHenTrongNgayDto } from "../../../services/pks/dto/pksDtos";
import KhamBenhForm from "./components/KhamBenhForm";
import getColumns from "./columns";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import PhongKhamSearchs from "./search";
import { IFilterDto } from "../../../models/IFilterDto";

const { confirm } = Modal;

const PhongKham = observer(() => {
    const { sessionStore } = useStore();
    const [isMobile] = useWindowResizeMobile(768);
    const [form] = Form.useForm();
    
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewLichHenTrongNgayDto[]>([]);
    const [total, setTotal] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [skipCount, setSkipCount] = useState(0);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>([
        { property: "ttbs", value: "TT_P", operator: "eq" }
    ]);
    
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ViewLichHenTrongNgayDto | null>(null);

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            const result = await pksReportService.getAllLichHenTrongNgay({
                filter: JSON.stringify(filterDtos),
                limit: pageSize,
                start: skipCount
            });
            // Chỉ hiển thị những người đã tiếp nhận (ttpl === 'TT_A')
            const filteredTotal = result.count;
            const filteredItems = result.items.filter(d => d.ttpl === "TT_A");
            
            setData(filteredItems);
            setTotal(filteredTotal);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoadding(false);
        }
    };

    useEffect(() => {
        sessionStore.setTitle("Màn hình Khám bệnh (Bác sĩ)");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [filterDtos, skipCount, pageSize]);

    const handleSave = async (values: any) => {
        if (!selectedItem) return;
        try {
            await pksPhieuKhamService.createPhieuKham({
                ...values,
                lichHenId: selectedItem.lichHenId,
                ngayTaiKham: values.ngayTaiKham ? values.ngayTaiKham.format("YYYY-MM-DD") : undefined,
                dichVus: values.dichVus || []
            });
            message.success("Đã hoàn thành khám và chỉ định dịch vụ");
            setDrawerVisible(false);
            form.resetFields();
            fetchData();
        } catch (error) {
            message.error("Lỗi khi lưu kết quả khám");
        }
    };

    const handleKhamAction = (record: ViewLichHenTrongNgayDto) => {
        setSelectedItem(record);
        setDrawerVisible(true);
        form.setFieldsValue({ dichVus: [] });
    };

    return (
        <Card title="Danh sách bệnh nhân chờ khám">
            <PhongKhamSearchs 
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
                            columns={getColumns(handleKhamAction)}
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
                                    <ViewItem item={item} onKham={handleKhamAction} />
                                </List.Item>
                            )}
                        />
                    )}
                </Col>
            </Row>

            <Drawer
                title={`Khám bệnh: ${selectedItem?.hoTen} (${selectedItem?.tuoi} tuổi)`}
                width={isMobile ? '100%' : 800}
                open={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                extra={
                    <Button type="primary" onClick={() => {
                        confirm({
                            title: 'Xác nhận hoàn tất',
                            icon: <ExclamationCircleOutlined />,
                            content: 'Bạn có chắc chắn muốn hoàn tất lượt khám này và lưu các chỉ định?',
                            okText: 'Xác nhận',
                            cancelText: 'Hủy',
                            onOk: () => form.submit()
                        });
                    }}>
                        Hoàn tất khám
                    </Button>
                }
            >
                {selectedItem && (
                    <Descriptions column={isMobile ? 1 : 2} bordered size="small" style={{ marginBottom: 20 }}>
                        <Descriptions.Item label="Lý do khám">{selectedItem.lyDoKham}</Descriptions.Item>
                        <Descriptions.Item label="SĐT">{selectedItem.soDienThoai}</Descriptions.Item>
                    </Descriptions>
                )}
                
                <KhamBenhForm form={form} onSave={handleSave} />
            </Drawer>
        </Card>
    );
});

const ViewItem = ({ item, onKham }: { item: ViewLichHenTrongNgayDto, onKham: (record: ViewLichHenTrongNgayDto) => void }) => {
    return (
        <Card 
            size="small"
            style={{ width: '100%', borderRadius: 8 }}
            title={<span style={{ fontWeight: 600 }}>{item.hoTen} ({item.tuoi}T)</span>}
            extra={<span style={{ color: item.ttlt === "TT_A" ? "#52c41a" : "#faad14" }}>{item.ttlt === "TT_A" ? "Đã đo SH" : "Chưa đo SH"}</span>}
        >
            <div style={{ marginBottom: 8 }}>
                <ClockCircleOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                <b>Giờ hẹn:</b> {item.gioHen}
            </div>
            <div style={{ marginBottom: 12, color: '#8c8c8c' }}>
                Lý do: {item.lyDoKham}
            </div>
            <Button 
                type="primary" 
                block 
                icon={<RightCircleOutlined />}
                onClick={() => onKham(item)}
            >
                Vào khám bệnh
            </Button>
        </Card>
    );
};

export default PhongKham;

