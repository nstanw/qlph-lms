import { Button, Card, Col, DatePicker, Form, Input, message, Row, TimePicker, Typography, Divider, Alert, Space } from "antd";
import { observer } from "mobx-react";
import React, { useState } from "react";
import dayjs from "dayjs";
import { SearchOutlined, SaveOutlined } from "@ant-design/icons";
import { useStore } from "../../../helpers/use-store";
import pksKhachHangService from "../../../services/pks/pksKhachHangService";
import pksLichHenService from "../../../services/pks/pksLichHenService";
import KhachHangForm from "./components/KhachHangForm";

const { Title } = Typography;

const DatLich = observer(() => {
    const { sessionStore } = useStore();
    const [khForm] = Form.useForm();
    const [lhForm] = Form.useForm();
    const [khachHangId, setKhachHangId] = useState<number | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    React.useEffect(() => {
        sessionStore.setTitle("Đặt lịch hẹn khám");
        const queryParams = new URLSearchParams(window.location.search);
        const phone = queryParams.get("phone");
        if (phone) {
            khForm.setFieldValue("soDienThoai", phone);
            // Delay slight to allow form render
            setTimeout(() => {
                handleSearchAction(phone);
            }, 500);
        }
    }, [sessionStore]);

    const handleSearchAction = async (phoneToSearch: string) => {
        if (!phoneToSearch) return;

        setIsSearching(true);
        try {
            const kh = await pksKhachHangService.getByPhone(phoneToSearch);
            if (kh) {
                setKhachHangId(kh.khachHangId);
                khForm.setFieldsValue({
                    hoTen: kh.hoTen,
                    gioiTinh: kh.gioiTinh,
                    ngaySinh: kh.ngaySinh ? dayjs(kh.ngaySinh) : undefined,
                    diaChi: kh.diaChi
                });
                message.success("Đã tìm thấy thông tin khách hàng cũ");
            } else {
                setKhachHangId(null);
                message.info("Khách hàng mới, vui lòng nhập thông tin");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsSearching(false);
        }
    };

    const handleSearch = () => {
        const phone = khForm.getFieldValue("soDienThoai");
        handleSearchAction(phone);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            let id = khachHangId;
            const khValues = await khForm.validateFields();
            const lhValues = await lhForm.validateFields();

            // Nếu là khách hàng mới hoặc cập nhật thông tin
            if (!id) {
                const newKh = await pksKhachHangService.create({
                    ...khValues,
                    ngaySinh: khValues.ngaySinh ? khValues.ngaySinh.format("YYYY-MM-DD") : undefined
                });
                id = newKh.khachHangId;
            }

            // Đặt lịch
            await pksLichHenService.create({
                khachHangId: id!,
                ngayHen: lhValues.ngayHen.format("YYYY-MM-DD"),
                gioHen: lhValues.gioHen.format("HH:mm"),
                lyDoKham: lhValues.lyDoKham
            });

            message.success("Đã đặt lịch thành công");
            lhForm.resetFields();
            khForm.resetFields();
            setKhachHangId(null);
        } catch (error: any) {
            console.error(error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Card title={<Title level={3}>PHIẾU ĐẶT LỊCH HẸN</Title>}>
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={10}>
                    <Divider orientation="left">Thông tin khách hàng</Divider>
                    <Space.Compact style={{ width: '100%', marginBottom: 16 }}>
                        <Form.Item name={["kh", "soDienThoaiSearch"]} noStyle>
                            <Input 
                                placeholder="Nhập số điện thoại để tìm kiếm..." 
                                autoComplete="off"
                                onPressEnter={handleSearch}
                                onChange={(e) => khForm.setFieldValue("soDienThoai", e.target.value)}
                            />
                        </Form.Item>
                        <Button type="primary" icon={<SearchOutlined />} loading={isSearching} onClick={handleSearch}>
                            Sửa/Tìm
                        </Button>
                    </Space.Compact>
                    <KhachHangForm form={khForm} />
                </Col>
                
                <Col xs={0} lg={1}><Divider type="vertical" style={{ height: '100%' }} /></Col>
                <Col xs={24} lg={0}><Divider type="horizontal" /></Col>

                <Col xs={24} lg={13}>
                    <Divider orientation="left">Nội dung đặt lịch</Divider>
                    <Form form={lhForm} layout="vertical" initialValues={{ ngayHen: dayjs() }}>
                        <Row gutter={16}>
                            <Col xs={24} sm={12}>
                                <Form.Item name="ngayHen" label="Ngày hẹn khám" rules={[{ required: true }]}>
                                    <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item name="gioHen" label="Giờ hẹn" rules={[{ required: true }]}>
                                    <TimePicker style={{ width: "100%" }} format="HH:mm" minuteStep={15} />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Form.Item name="lyDoKham" label="Lý do khám / Triệu chứng">
                            <Input.TextArea rows={4} placeholder="Nhập lý do khách hàng muốn khám..." />
                        </Form.Item>
                        
                        <Alert 
                            message="Lưu ý: " 
                            description="Vui lòng kiểm tra kỹ thông tin trước khi lưu. Lịch hẹn sau khi lưu sẽ hiển thị ở danh sách tiếp nhận."
                            type="info"
                            showIcon
                            style={{ marginBottom: 20 }}
                        />

                        <Form.Item>
                            <Button type="primary" size="large" icon={<SaveOutlined />} block loading={isSaving} onClick={handleSave}>
                                HOÀN TẤT ĐẶT LỊCH
                            </Button>
                        </Form.Item>
                    </Form>
                </Col>
            </Row>
        </Card>
    );
});

export default DatLich;
