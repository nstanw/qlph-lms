import { Tag } from "antd";

const RolesColumn = [
    {
        title: "UserName",
        dataIndex: "userName",
        key: "userName",
        width: 150,
        render: (text: string) => <div>{text}</div>,
    },
    {
        title: "FullName",
        dataIndex: "fullName",
        key: "fullName",
        width: 150,
        render: (text: string) => <div>{text}</div>,
    },
    {
        title: "EmailAddress",
        dataIndex: "emailAddress",
        key: "emailAddress",
        width: 150,
        render: (text: string) => <div>{text}</div>,
    },
    {
        title: "IsActive",
        dataIndex: "isActive",
        key: "isActive",
        width: 150,
        render: (text: boolean) => (text === true ? <Tag color="#2db7f5">{"Yes"}</Tag> : <Tag color="red">{"No"}</Tag>),
    },
];
export default RolesColumn;
