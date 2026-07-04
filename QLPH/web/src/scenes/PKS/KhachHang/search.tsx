import { Button, Col, Form, Input, Row } from "antd";
import { useForm } from "antd/lib/form/Form";
import * as React from "react";
import { observer } from "mobx-react";
import { IFilterDto } from "../../../models/IFilterDto";
import { pushFilterDto2 } from "../../../utils/pushFilterDto2";

const layout = {
    labelCol: { span: 8 },
    wrapperCol: { span: 16 },
};
const tailLayout = {
    wrapperCol: { span: 24 },
};

interface KhachHangSearchsProps {
    handleSubmit: (filters: IFilterDto[]) => Promise<void> | void;
}

const KhachHangSearchs: React.FC<KhachHangSearchsProps> = observer(({ handleSubmit }) => {
    const [form] = useForm();
    const getFields = () => {
        const children: any[] = [];
        return children;
    };

    const onFinish = async (values) => {
        const filterDtos: IFilterDto[] = [];

        // Xử lý tìm kiếm text
        if (values.q) {
            pushFilterDto2(filterDtos, {
                property: "q",
                value: values.q,
                operator: "eq",
            });
        }

        await handleSubmit(filterDtos);
    };

    const resetForm = async () => {
        form.resetFields();
        const values = form.getFieldsValue();
        await onFinish(values);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            const values = form.getFieldsValue();
            onFinish(values);
        }
    };

    return (
        <Form {...layout} form={form} name="advanced_search" className="ant-advanced-search-form" onFinish={onFinish}>
            <Row gutter={[16, 16]}>
                <Col xs={24} md={16}>
                    <Form.Item name="q" style={{ marginBottom: 0 }} wrapperCol={{ span: 24 }}>
                        <Input placeholder="Tìm theo tên, SĐT hoặc địa chỉ..." onKeyDown={handleKeyDown} />
                    </Form.Item>
                </Col>
                <Col xs={12} md={4}>
                    <Button type="primary" htmlType="submit" block>
                        Tìm kiếm
                    </Button>
                </Col>
                <Col xs={12} md={4}>
                    <Button
                        onClick={resetForm}
                        block
                    >
                        Xóa bộ lọc
                    </Button>
                </Col>
            </Row>
        </Form>
    );
});

export default KhachHangSearchs;
