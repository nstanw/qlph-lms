import { Button, Card, Col, Dropdown, Modal, Row, Spin, Table, message } from "antd";
import { observer } from "mobx-react-lite";
import React from "react";
import { useStore } from "../../../helpers/use-store";
import RolesColumn from "./colunms";
import DialogCreateUser from "./components/dialogCreateUser";
import DialogUpdateUser from "./components/dialogUpdateUser";
import RoleSearchs from "./search";

export interface IRoleState {
    modalVisible: boolean;
    maxResultCount: number;
    skipCount: number;
    roleId: number;
    filter: string;
}

const Users = observer(() => {
    const { userStore, sessionStore } = useStore();
    const { users } = userStore;
    const [keyword] = React.useState("");
    const [pageSize] = React.useState(20);
    const [skipCount, setSkipCount] = React.useState(0);
    const [spinning, setSpinning] = React.useState(false);
    const [visiableDialogUpdate, setVisiableDialogUpdate] = React.useState(false);
    // const [roleId, setRoleId] = React.useState(0);

    const getAllRoles = async () => {
        setSpinning(true);
        await userStore.getAll({ maxResultCount: pageSize, skipCount: skipCount, keyword: keyword });
        setSpinning(false);
    };

    React.useEffect(() => {
        (async function run() {
            await userStore.getRoles();
            await getAllRoles();
        })();
    }, [pageSize, skipCount]);

    React.useEffect(() => {
        sessionStore.setTitle("Users");
        return function clearUp() {};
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
                        <DialogCreateUser
                            onCancel={() => {}}
                            onOk={async () => {
                                getAllRoles();
                            }}
                        />
                        <Col span={24}>
                            <Table
                                style={{ marginTop: 8 }}
                                rowKey="id"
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
                                                                    await userStore.get({ id: record.id });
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
                                                                            setSpinning(true);
                                                                            try {
                                                                                userStore.delete({ id: record.id });
                                                                                message.success("Thành công");
                                                                            } catch (error) {
                                                                                message.error("Đã xảy ra lỗi");
                                                                            }
                                                                            setSpinning(false);
                                                                        },
                                                                        onCancel: () => {},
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
                                dataSource={users === undefined ? [] : users.items}
                                loading={spinning}
                                pagination={{
                                    pageSize: pageSize,
                                    total: users === undefined ? 0 : users.totalCount,
                                    defaultCurrent: 1,
                                }}
                                onChange={handleTableChange}
                            />
                        </Col>
                    </Row>
                </Spin>
            </Card>
            <DialogUpdateUser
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

export default Users;
