import { Modal, Table } from "antd";
import { observer } from "mobx-react";
import React from "react";
import { useStore } from "../../../../helpers/use-store";

export interface IPermissions {
    name: string;
    displayName: string;
    description: string;
    id: number;
}

const DialogListPermission = observer(({ visiable, onCancel, onChange, onOk }) => {
    const { roleStore } = useStore();
    const { allPermissions, roleEdit } = roleStore;
    const [groupPermissions, setGroupPermissions] = React.useState<object[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = React.useState<string[]>([]);

    React.useEffect(() => {
        if (allPermissions) {
            //lấy các thành phần trong nhóm
            const category = allPermissions.map((p) => p.name.split(/[_\\.]/)[1]);
            const propertys = Array.from(new Set(category));

            // lọc ra tên nhóm
            const items: any = [];
            for (let index = 0; index < propertys.length; index++) {
                const listPermissions = allPermissions.filter(
                    (permission) => permission.name !== undefined && permission.name.split(/[_\\.]/)[1] === propertys[index],
                );
                const value = listPermissions;
                const newObj = {
                    name: propertys[index],
                    description: "",
                    displayName: "",
                    key: index,
                    children: value.map((d) => ({ key: d.name, ...d })),
                };
                items.push(newObj);
            }
            setGroupPermissions(items);

            if (roleEdit !== undefined && roleEdit.grantedPermissionNames.length > 0) {
                setSelectedRowKeys(roleEdit.grantedPermissionNames);
            } else {
                setSelectedRowKeys([]);
            }
        }
    }, [visiable === true]);

    const handleCancel = () => {
        setSelectedRowKeys([]);
        if (onCancel) {
            onCancel();
        }
    };
    const onDone = () => {
        roleEdit.grantedPermissionNames = selectedRowKeys;
        onChange(selectedRowKeys);
        if (onOk) {
            onOk();
        }
    };

    const columns = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Display Name",
            dataIndex: "displayName",
            key: "displayName",
        },
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (_selectedRowKeys, selectedRows) => {
            if (selectedRows) {
                const listCheck = selectedRows.filter((row) => (row.name === undefined ? false : row.name.split(/[_\\.]/)[0] === "Pages"));
                setSelectedRowKeys(listCheck.map((row) => row.name));
            }
        },
    };

    return (
        <>
            <Modal title="Chọn permission" open={visiable} onCancel={handleCancel} onOk={onDone} width="90%">
                <Table id="key" columns={columns} pagination={false} rowSelection={{ ...rowSelection, checkStrictly: false }} dataSource={groupPermissions} />
            </Modal>
        </>
    );
});
export default DialogListPermission;
