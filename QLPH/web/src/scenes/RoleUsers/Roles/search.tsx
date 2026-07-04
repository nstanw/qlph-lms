import { Button, Col, Form, Input, Row } from "antd";
import { useForm } from "antd/lib/form/Form";
import { observer } from "mobx-react";
import { useStore } from "../../../helpers/use-store";

const tailLayout = {
    wrapperCol: { span: 24 },
};
const RoleSearchs = observer(() => {
    const [form] = useForm();
    const { roleStore } = useStore();

    const onFinish = async (values) => {
        await roleStore.getAll({ keyword: values.q, maxResultCount: 500, skipCount: 0 });
    };
    return (
        <Form form={form} name="advanced_search" className="ant-advanced-search-form" onFinish={onFinish}>
            <Row gutter={24}>
                <Col key="searchE" span={24}>
                    <Form.Item {...tailLayout} name="q" label="Tìm kiếm">
                        <Input placeholder="Tìm kiếm" />
                    </Form.Item>
                </Col>
            </Row>
            <Row>
                <Col span={24} style={{ textAlign: "right" }}>
                    <Button type="primary" htmlType="submit">
                        Tìm kiếm
                    </Button>
                    <Button
                        style={{ margin: "0 8px" }}
                        onClick={() => {
                            form.resetFields();
                            roleStore.getAll({ keyword: "", maxResultCount: 500, skipCount: 0 });
                        }}
                    >
                        Xóa bộ lọc
                    </Button>
                </Col>
            </Row>
        </Form>
    );
});

export default RoleSearchs;
