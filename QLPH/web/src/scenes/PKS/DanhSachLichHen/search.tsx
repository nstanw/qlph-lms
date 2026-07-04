import { Button, Col, Form, Input, Row, DatePicker } from "antd";
import { useForm } from "antd/lib/form/Form";
import * as React from "react";
import { observer } from "mobx-react";
import dayjs from "dayjs";
import { IFilterDto } from "../../../models/IFilterDto";
import { pushFilterDto2 } from "../../../utils/pushFilterDto2";

const layout = {
    labelCol: { span: 8 },
    wrapperCol: { span: 16 },
};
const tailLayout = {
    wrapperCol: { span: 24 },
};

interface LichHenSearchsProps {
    handleSubmit: (filters: IFilterDto[]) => Promise<void> | void;
}

const LichHenSearchs: React.FC<LichHenSearchsProps> = observer(({ handleSubmit }) => {
    const [form] = useForm();

    const onFinish = async (values) => {
        const filterDtos: IFilterDto[] = [];

        if (values.ngayhen) {
            pushFilterDto2(filterDtos, {
                property: "ngayhen",
                value: values.ngayhen.format("YYYY-MM-DD"),
                operator: "eq",
            });
        }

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
        form.setFieldsValue({
            ngayhen: dayjs(),
            q: ""
        });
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
        <Form 
            {...layout} 
            form={form} 
            name="lichhen_search" 
            onFinish={onFinish}
            initialValues={{ ngayhen: dayjs() }}
        >
            <Row gutter={[16, 16]}>
                <Col xs={24} md={8}>
                    <Form.Item name="q" style={{ marginBottom: 0 }} wrapperCol={{ span: 24 }}>
                        <Input placeholder="Tìm theo tên hoặc số điện thoại..." onKeyDown={handleKeyDown} />
                    </Form.Item>
                </Col>
                <Col xs={24} md={8}>
                    <Form.Item name="ngayhen" label="Ngày khám" style={{ marginBottom: 0 }} wrapperCol={{ span: 24 }}>
                        <DatePicker format="DD/MM/YYYY" style={{ width: "100%" }} />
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

export default LichHenSearchs;
