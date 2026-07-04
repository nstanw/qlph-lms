import { Card, Col, Row, Spin, Table, Button, Form, Space, Input, Dropdown, Menu, Modal, message } from "antd";
import { observer } from "mobx-react-lite";
import React from "react";
import { useStore } from "../../../helpers/use-store";
import Colunms from "./colunms";
import { PagedResultTotalDto } from "../../../services/dto/pagedResultTotalDto";
import { IFilterDto } from "../../../models/IFilterDto";
import PhongBanSelect from "../../../components/Selector/PhongBans/phongBanSelect";
import DialogAddNhanVien from "./components/dialogAddNhanVien";
import { ViewNhanVienChucVu } from "../../../services/user/dto/ViewNhanVienChucVu";
import userService from "../../../services/user/userService";
import ChucVuOfDinhMucSelect from "../../../components/Selector/ChucVu/chucVuOfDinhMucSelect";

export interface IRoleState {
    modalVisible: boolean;
    maxResultCount: number;
    skipCount: number;
    roleId: number;
    filter: string;
}

const ChucVus = observer(() => {
    const { sessionStore } = useStore();
    const [q, setQ] = React.useState("");
    const [pageSize] = React.useState(20);
    const [skipCount, setSkipCount] = React.useState(0);
    const [spinning, setSpinning] = React.useState(false);
    const [maChucVu, setMaChucVu] = React.useState<any>();
    const [maPhongBan, setMaPhongBan] = React.useState<any>();
    const [viewNhanVienOfChucVu, setViewNhanVienOfChucVu] = React.useState<PagedResultTotalDto<ViewNhanVienChucVu>>();

    React.useEffect(() => {
        if (maPhongBan && maChucVu) {
            (async function run() {
                await getAllViewNhanVienOfChucVu();
            })();
        }
    }, [pageSize, skipCount, q]);

    // React.useEffect(() => {
    //     if (maPhongBan) {
    //         setMaChucVu("");
    //         setMaChucVu(maPhongBan.value);
    //     }
    // }, [maPhongBan]);

    React.useEffect(() => {
        sessionStore.setTitle("Chức vụ");
        return function clearUp() { };
    }, []);

    const getAllViewNhanVienOfChucVu = async () => {
        setSpinning(true);

        const filter: IFilterDto[] = [
            {
                property: "machucvu",
                value: maChucVu.value,
                operator: "eq",
            },
            {
                property: "maphongban",
                value: maPhongBan.value,
                operator: "eq",
            },
        ];
        const getAll = await userService.getAllViewNhanVienOfChucVu({ filter: JSON.stringify(filter), limit: pageSize, start: skipCount, q: q });
        setViewNhanVienOfChucVu(getAll);
        setSpinning(false);
    };

    //form search dinh muc
    const onFinish = async (values: any) => {
        setQ(values.q);
        if (maPhongBan && maChucVu) {
            (async function run() {
                await getAllViewNhanVienOfChucVu();
            })();
        }
    };

    const onFinishFailed = (errorInfo: any) => {
        console.log("Failed:", errorInfo);
    };

    const handleTableChange = (pagination: any) => {
        setSkipCount((pagination.current - 1) * pageSize);
    };

    return (
        <>
            <Card>
                <Form name="basic" labelCol={{ span: 4 }} wrapperCol={{ span: 18 }} onFinish={onFinish} onFinishFailed={onFinishFailed}>
                    <Row gutter={24}>
                        <Col span={12}>
                            <Form.Item label="Phòng ban" name="maPhongBan" rules={[{ required: true }]}>
                                <PhongBanSelect onChange={(value) => setMaPhongBan(value)}></PhongBanSelect>
                            </Form.Item>
                            {maPhongBan && (
                                <Form.Item label="Chức vụ" name="maChucVu" rules={[{ required: true }]}>
                                    <ChucVuOfDinhMucSelect
                                        onChange={(cv) => {
                                            console.log(cv);
                                            setMaChucVu(cv);
                                        }}
                                        maPhongBan={maPhongBan.value}
                                    />
                                </Form.Item>
                            )}
                        </Col>
                        <Col key="searchE" span={12}>
                            <Form.Item name="q" label="Tìm kiếm">
                                <Input placeholder="Tìm kiếm" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item wrapperCol={{ offset: 2, span: 22 }}>
                        <Space>
                            <Button key={1} type="primary" htmlType="submit">
                                Xem chi tiết
                            </Button>
                            <DialogAddNhanVien
                                maChucVuRef={maChucVu}
                                maPhongBanRef={maPhongBan}
                                key={3}
                                onOk={async (values) => {
                                    if (values) {
                                        setSpinning(true);
                                        const filter: IFilterDto[] = [
                                            {
                                                property: "machucvu",
                                                value: values.maChucVu.value,
                                                operator: "eq",
                                            },
                                            {
                                                property: "maphongban",
                                                value: values.maPhongBan.value,
                                                operator: "eq",
                                            },
                                        ];
                                        const getAll = await userService.getAllViewNhanVienOfChucVu({
                                            filter: JSON.stringify(filter),
                                            limit: pageSize,
                                            start: skipCount,
                                            q: q,
                                        });
                                        setViewNhanVienOfChucVu(getAll);
                                        setSpinning(false);
                                    }
                                }}
                            ></DialogAddNhanVien>
                        </Space>
                    </Form.Item>
                </Form>
            </Card>
            {viewNhanVienOfChucVu && (
                <Card style={{ marginTop: 20 }}>
                    <Spin spinning={spinning}>
                        <Row>
                            <Col span={24}>
                                <Table
                                    style={{ marginTop: 8 }}
                                    rowKey="id"
                                    bordered={true}
                                    columns={[
                                        ...Colunms,
                                        {
                                            title: "Chọn hành động",
                                            key: "Action",
                                            width: 150,
                                            render: (_text: string, record) => (
                                                <div>
                                                    <Dropdown
                                                        trigger={["click"]}
                                                        overlay={
                                                            <Menu>
                                                                <Menu.Item
                                                                    key="delete"
                                                                    onClick={() => {
                                                                        Modal.confirm({
                                                                            title: "Xóa Nhân viên này?",
                                                                            onOk: async () => {
                                                                                setSpinning(true);
                                                                                try {
                                                                                    await userService.deleteNhanVien(record.id);
                                                                                    await getAllViewNhanVienOfChucVu();
                                                                                    message.success("Thành công");
                                                                                } catch (error) {
                                                                                    message.error("Đã xảy ra lỗi");
                                                                                }
                                                                                setSpinning(false);
                                                                            },
                                                                            onCancel: () => { },
                                                                        });
                                                                    }}
                                                                >
                                                                    <Button color="danger" variant="solid">
                                                                        Xóa Chức vụ
                                                                    </Button>
                                                                </Menu.Item>
                                                            </Menu>
                                                        }
                                                        placement="bottomLeft"
                                                    >
                                                        <Button type="primary">Actions</Button>
                                                    </Dropdown>
                                                </div>
                                            ),
                                        },
                                    ]}
                                    dataSource={viewNhanVienOfChucVu === undefined ? [] : viewNhanVienOfChucVu.items}
                                    loading={spinning}
                                    pagination={{
                                        pageSize: pageSize,
                                        total: viewNhanVienOfChucVu === undefined ? 0 : viewNhanVienOfChucVu.count,
                                        defaultCurrent: 1,
                                    }}
                                    onChange={handleTableChange}
                                />
                            </Col>
                        </Row>
                    </Spin>
                </Card>
            )}
        </>
    );
});

export default ChucVus;
