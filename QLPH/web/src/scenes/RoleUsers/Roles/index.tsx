import { Button, Card, Col, Dropdown, Modal, Row, Spin, Table, message } from "antd";
import { observer } from "mobx-react-lite";
import React from "react";
import { useStore } from "../../../helpers/use-store";
import { GetAllRoleOutput } from "../../../services/role/dto/getAllRoleOutput";
import roleService from "../../../services/role/roleService";
import RolesColumn from "./colunms";
import CreateRole from "./components/dialogCreateRole";
import DialogUpdateRole from "./components/dialogUpdateRole";
import RoleSearchs from "./search";

export interface IRoleState {
    modalVisible: boolean;
    maxResultCount: number;
    skipCount: number;
    roleId: number;
    filter: string;
}

const Roles = observer(() => {
    const { roleStore, sessionStore } = useStore();
    const { roles } = roleStore;
    const [keyword] = React.useState("");
    const [pageSize] = React.useState(20);
    const [skipCount, setSkipCount] = React.useState(0);
    const [spinning, setSpinning] = React.useState(false);
    const [visiableDialogUpdate, setVisiableDialogUpdate] = React.useState(false);
    // const [roleId, setRoleId] = React.useState(0);

    const getAllRoles = async () => {
        setSpinning(true);
        roleStore.getAll({ maxResultCount: pageSize, skipCount: skipCount, keyword: keyword });
        setSpinning(false);
    };

    React.useEffect(() => {
        (async function run() {
            await getAllRoles();
        })();
    }, [pageSize, skipCount]);

    React.useEffect(() => {
        sessionStore.setTitle("Roles");
        return function clearUp() { };
    }, []);

    const handleTableChange = (pagination: any) => {
        setSkipCount((pagination.current - 1) * pageSize);
    };

    return (
        <>
            <Card>
                <Spin spinning={spinning}>
                    <RoleSearchs />
                    <Row>
                        <CreateRole
                            onCancel={() => { }}
                            onOk={async () => {
                                setSpinning(true);
                                await getAllRoles();
                                setSpinning(false);
                            }}
                        />
                        <Col span={24}>
                            <Table
                                style={{ marginTop: 8 }}
                                rowKey={(record: GetAllRoleOutput) => `role${record.id}`}
                                bordered={true}
                                columns={[
                                    ...RolesColumn,
                                    {
                                        title: "Action",
                                        key: "Action",
                                        width: 150,
                                        render: (_text: string, record: any) => (
                                            <div>
                                                <Dropdown
                                                    trigger={["click"]}
                                                    menu={{
                                                        items: [
                                                            {
                                                                key: "edit",
                                                                label: <>Edit</>,
                                                                onClick: async () => {
                                                                    setSpinning(true);
                                                                    await roleStore.getRoleForEdit({ id: record.id });
                                                                    await roleStore.getAllPermissions();
                                                                    setVisiableDialogUpdate(true);
                                                                    setSpinning(false);
                                                                },
                                                            },
                                                            {
                                                                key: "delete",
                                                                label: <>Delete</>,
                                                                onClick: () => {
                                                                    Modal.confirm({
                                                                        title: "Xóa Roles này?",
                                                                        onOk: async () => {
                                                                            try {
                                                                                setSpinning(true);
                                                                                await roleService.delete({ id: record.id });
                                                                                await getAllRoles();
                                                                                message.success("Thành công");
                                                                                setSpinning(false);
                                                                            } catch (error) {
                                                                                message.error("Đã xảy ra lỗi");
                                                                                setSpinning(false);
                                                                            }
                                                                        },
                                                                        onCancel: () => { },
                                                                    });
                                                                },
                                                            },
                                                        ],
                                                    }}
                                                    placement="bottomLeft"
                                                >
                                                    <Button type="primary">Actions</Button>
                                                </Dropdown>
                                            </div>
                                        ),
                                    },
                                ]}
                                dataSource={roles === undefined ? [] : roles.items}
                                loading={spinning}
                                pagination={false}
                            // pagination={{
                            //     pageSize: pageSize,
                            //     total: roles === undefined ? 0 : roles.totalCount,
                            //     defaultCurrent: 1,
                            // }}
                            // onChange={handleTableChange}
                            />
                        </Col>
                    </Row>
                </Spin>
            </Card>
            <DialogUpdateRole
                visiable={visiableDialogUpdate}
                onCancel={() => {
                    setVisiableDialogUpdate(false);
                }}
                onOk={async () => {
                    await getAllRoles();
                    setVisiableDialogUpdate(false);
                }}
            />
        </>
    );
});

export default Roles;
