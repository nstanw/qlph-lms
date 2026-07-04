const RolesColumn = [
    {
        title: "STT",
        dataIndex: "stt",
        key: "stt",
        width: 50,
        render: (_text: any, _record: any, index: number) => index + 1,
    },
    {
        title: "Role Name",
        dataIndex: "name",
        key: "name",
        width: 150,
        render: (text: string) => <div>{text}</div>,
    },
    {
        title: "Display Name",
        dataIndex: "displayName",
        key: "displayName",
        width: 150,
        render: (text: string) => <div>{text}</div>,
    },
];
export default RolesColumn;
