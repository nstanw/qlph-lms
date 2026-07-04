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

interface PhongKhamSearchsProps {
    handleSubmit: (filters: IFilterDto[]) => Promise<void> | void;
}

const PhongKhamSearchs: React.FC<PhongKhamSearchsProps> = observer(({ handleSubmit }) => {
    const [form] = useForm();

    const onFinish = async (values) => {
        const filterDtos: IFilterDto[] = [
            { property: "ttbs", value: "TT_P", operator: "eq" } // Mặc định chờ khám
        ];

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
        <Form {...layout} form={form} name="phongkham_search" onFinish={onFinish}>
            <Row gutter={[16, 16]}>
                <Col xs={24} md={16}>
                    <Form.Item name="q" style={{ marginBottom: 0 }} wrapperCol={{ span: 24 }}>
                        <Input placeholder="Tìm tên bệnh nhân..." onKeyDown={handleKeyDown} />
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

export default PhongKhamSearchs;
