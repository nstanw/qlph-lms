import React, { useEffect, useState } from "react";
import { Form, Input, DatePicker, Select, Divider, Table, Button, Space, InputNumber, Row, Col } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import pksDichVuService from "../../../../services/pks/pksDichVuService";
import { DichVuDto } from "../../../../services/pks/dto/pksDtos";

interface Props {
    form: any;
    onSave: (values: any) => void;
}

const KhamBenhForm: React.FC<Props> = ({ form, onSave }) => {
    const [allDichVus, setAllDichVus] = useState<DichVuDto[]>([]);
    const dichVus = Form.useWatch("dichVus", form);

    useEffect(() => {
        const loadDichVus = async () => {
            const result = await pksDichVuService.getAll({ limit: 1000, start: 0 });
            setAllDichVus(result.items);
        };
        loadDichVus();
    }, []);

    const handleAddDichVu = (dichVuId: number) => {
        const dv = allDichVus.find(d => d.dichVuId === dichVuId);
        if (!dv) return;

        const current = form.getFieldValue("dichVus") || [];
        if (current.some((item: any) => item.dichVuId === dichVuId)) return;

        form.setFieldValue("dichVus", [...current, { 
            dichVuId: dv.dichVuId, 
            tenDichVu: dv.tenDichVu,
            soLuong: 1, 
            donGia: dv.donGia 
        }]);
    };

    return (
        <Form form={form} layout="vertical" onFinish={onSave}>
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item name="trieuChung" label="Triệu chứng lâm sàng" rules={[{ required: true }]}>
                        <Input.TextArea rows={3} />
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item name="chanDoan" label="Chẩn đoán / Kết luận" rules={[{ required: true }]}>
                        <Input.TextArea rows={3} />
                    </Form.Item>
                </Col>
            </Row>

            <Divider orientation="left">Chỉ định dịch vụ / Cận lâm sàng</Divider>
            <Space style={{ marginBottom: 16 }}>
                <Select
                    placeholder="Chọn dịch vụ chỉ định..."
                    style={{ width: 300 }}
                    showSearch
                    optionFilterProp="children"
                    onChange={handleAddDichVu}
                    value={null}
                >
                    {allDichVus.filter(d => d.trangThai).map(d => (
                        <Select.Option key={d.dichVuId} value={d.dichVuId}>
                            {d.tenDichVu} ({d.donGia.toLocaleString()}đ)
                        </Select.Option>
                    ))}
                </Select>
            </Space>

            <Form.List name="dichVus">
                {(fields, { remove }) => (
                    <Table
                        dataSource={dichVus}
                        pagination={false}
                        rowKey="dichVuId"
                        columns={[
                            { title: "Tên dịch vụ", dataIndex: "tenDichVu", key: "tenDichVu" },
                            { 
                                title: "Số lượng", 
                                dataIndex: "soLuong", 
                                key: "soLuong",
                                render: (_, __, index) => (
                                    <Form.Item name={[index, "soLuong"]} noStyle>
                                        <InputNumber min={1} />
                                    </Form.Item>
                                )
                            },
                            { 
                                title: "Đơn giá", 
                                dataIndex: "donGia", 
                                render: (val) => val.toLocaleString() 
                            },
                            {
                                title: "Thành tiền",
                                render: (_: any, record: any, index: number) => {
                                    const sl = form.getFieldValue(["dichVus", index, "soLuong"]) || 1;
                                    return (sl * (record.donGia || 0)).toLocaleString();
                                }
                            },
                            {
                                title: "Thao tác",
                                render: (_, __, index) => (
                                    <Button icon={<DeleteOutlined />} danger onClick={() => remove(index)} />
                                )
                            }
                        ]}
                    />
                )}
            </Form.List>

            <Divider orientation="left">Dặn dò & Hẹn tái khám</Divider>
            <Row gutter={16}>
                <Col span={16}>
                    <Form.Item name="loiDanDo" label="Lời dặn của bác sĩ">
                        <Input.TextArea rows={2} />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item name="ngayTaiKham" label="Ngày tái khám">
                        <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};

export default KhamBenhForm;
