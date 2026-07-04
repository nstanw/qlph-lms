import { Button, Col, Form, Input, Row, Switch } from "antd";
import { useForm } from "antd/lib/form/Form";
import { LabeledValue } from "antd/lib/select";
import { observer } from "mobx-react";
import { useCallback, useState } from "react";
import PhongBanSelect from "../../../components/NhanViens/phongBanSelect";
import { IFilterDto } from "../../../models/IFilterDto";
import { PhongBanDto } from "../../../services/phongBans/dto/phongBanDto";

const tailLayout = {
    wrapperCol: { span: 24 },
};

interface IUserSearchsProps {
    handleSubmit: (q?: string, filter?: IFilterDto[]) => void;
}

const UserSearchs = observer(({ handleSubmit }: IUserSearchsProps) => {
    const [form] = useForm();
    const [selectedPhongBan, setSelectedPhongBan] = useState<LabeledValue>();
    const [isNhanVienCongTy, setIsNhanVienCongTy] = useState<boolean>(true);

    const onFinish = useCallback(
        async (values) => {
            const filter: IFilterDto[] = [];

            if (selectedPhongBan && selectedPhongBan.key) {
                filter.push({
                    property: "maPhongBan",
                    value: selectedPhongBan.key as string,
                    operator: "eq",
                });
            }

            // Add isNhanVienCongTy filter
            filter.push({
                property: "isNhanVienCongTy",
                value: isNhanVienCongTy.toString(),
                operator: "eq",
            });

            handleSubmit(values.q?.trim() || "", filter);
        },
        [selectedPhongBan, isNhanVienCongTy, handleSubmit],
    );

    const handleReset = useCallback(() => {
        form.resetFields();
        setSelectedPhongBan(undefined);
        setIsNhanVienCongTy(true); // Reset to default true
        handleSubmit("", [{ property: "isNhanVienCongTy", value: "true", operator: "eq" }]);
    }, [form, handleSubmit]);

    return (
        <Form form={form} name="advanced_search" className="ant-advanced-search-form" onFinish={onFinish}>
            <Row gutter={24}>
                <Col span={8}>
                    <Form.Item name="q" label="Tìm kiếm chung">
                        <Input placeholder="Nhập từ khóa tìm kiếm" />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item label="Phòng ban">
                        <PhongBanSelect
                            value={selectedPhongBan}
                            onChange={(value: LabeledValue, object: PhongBanDto) => {
                                setSelectedPhongBan(value);
                            }}
                            style={{ width: "100%" }}
                        />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item label="Trạng thái nhân viên">
                        <Switch
                            checked={isNhanVienCongTy}
                            onChange={setIsNhanVienCongTy}
                            checkedChildren="Nhân viên công ty"
                            unCheckedChildren="Không phải nhân viên"
                        />
                    </Form.Item>
                </Col>
            </Row>
            <Row>
                <Col span={24} style={{ textAlign: "right" }}>
                    <Button type="primary" htmlType="submit">
                        Tìm kiếm
                    </Button>
                    <Button style={{ margin: "0 8px" }} onClick={handleReset}>
                        Xóa bộ lọc
                    </Button>
                </Col>
            </Row>
        </Form>
    );
});

export default UserSearchs;
