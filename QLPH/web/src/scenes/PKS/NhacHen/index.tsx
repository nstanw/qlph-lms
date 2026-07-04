import { Card, Table, message, Row, Col, DatePicker, Typography } from "antd";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useStore } from "../../../helpers/use-store";
import pksReportService from "../../../services/pks/pksReportService";
import pksLichHenService from "../../../services/pks/pksLichHenService";
import { ViewLichHenTrongNgayDto } from "../../../services/pks/dto/pksDtos";
import getColumns from "./columns";
import NhacHenModal from "./components/NhacHenModal";

const { Title } = Typography;

const NhacHen = observer(() => {
    const { sessionStore } = useStore();
    
    const [isLoadding, setIsLoadding] = useState(true);
    const [data, setData] = useState<ViewLichHenTrongNgayDto[]>([]);
    const [selectedDate, setSelectedDate] = useState(dayjs().add(1, 'day')); // Mặc định là ngày mai
    
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ViewLichHenTrongNgayDto | null>(null);

    const fetchData = async () => {
        setIsLoadding(true);
        try {
            // Lọc theo ngày đã chọn
            const filters = [
                { property: "ngayhen", value: selectedDate.format("YYYY-MM-DD"), operator: "eq" }
            ];
            
            const result = await pksReportService.getAllLichHenTrongNgay({
                filter: JSON.stringify(filters),
                limit: 100,
                start: 0
            });
            
            // Ở màn hình này, ưu tiên hiển thị những người cần nhắc (TTNH != 'TT_A' hoặc hiển thị tất cả để quản lý)
            setData(result.items);
        } catch (error) {
            console.error(error);
            message.error("Lỗi khi tải dữ liệu");
        } finally {
            setIsLoadding(false);
        }
    };

    useEffect(() => {
        sessionStore.setTitle("Màn hình Nhắc hẹn khách hàng");
    }, [sessionStore]);

    useEffect(() => {
        fetchData();
    }, [selectedDate]);

    const handleUpdateAction = (record: ViewLichHenTrongNgayDto) => {
        setSelectedItem(record);
        setModalVisible(true);
    };

    const handleSave = async (values: any) => {
        if (!selectedItem) return;
        try {
            await pksLichHenService.updateNhacHen({
                lichHenId: selectedItem.lichHenId,
                ttnh: values.ttnh,
                ghiChuNhacHen: values.ghiChuNhacHen
            });
            message.success("Đã cập nhật trạng thái nhắc hẹn");
            setModalVisible(false);
            fetchData();
        } catch (error) {
            message.error("Lỗi khi cập nhật dữ liệu");
        }
    };

    return (
        <Card>
            <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 20 }}>
                <Col span={18}>
                    <Title level={4} style={{ margin: 0 }}>DANH SÁCH KHÁCH HÀNG CẦN NHẮC HẸN</Title>
                </Col>
                <Col span={6} style={{ textAlign: 'right' }}>
                    <span style={{ marginRight: 10 }}>Chọn ngày hẹn:</span>
                    <DatePicker 
                        value={selectedDate} 
                        onChange={(date) => date && setSelectedDate(date)}
                        format="DD/MM/YYYY"
                        allowClear={false}
                    />
                </Col>
            </Row>

            <Table
                loading={isLoadding}
                columns={getColumns(handleUpdateAction)}
                dataSource={data}
                rowKey="lichHenId"
                bordered
                pagination={false}
                scroll={{ x: 'max-content' }}
                locale={{ emptyText: "Không có lịch hẹn trong ngày này" }}
            />
            
            <NhacHenModal
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onSave={handleSave}
                patientName={selectedItem?.hoTen || ""}
                initialValues={selectedItem}
            />
        </Card>
    );
});

export default NhacHen;
