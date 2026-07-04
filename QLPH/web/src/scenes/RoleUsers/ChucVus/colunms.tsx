const Colunms = [
    {
        title: "Nhân viên",
        dataIndex: "tenNhanVien",
        key: "tenNhanVien",
        render: (text: string) => <div>{text}</div>,
    },
    {
        title: "Chức vụ",
        dataIndex: "tenChucVu",
        key: "tenChucVu",
        render: (text: string) => <div>{text}</div>,
    },
    {
        title: "Phòng ban",
        dataIndex: "tenPhongBan",
        key: "tenPhongBan",
        render: (text: string) => <div>{text}</div>,
    },
];
export default Colunms;
