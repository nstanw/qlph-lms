import { Tag, Typography } from "antd";
import { formatCommaNumber } from "../../../utils/number";
import { ViewNhanVien } from "../../../services/nhanViens/dto/ViewNhanVien";

const { Text } = Typography;

const UserColumn = [
    {
        title: "STT",
        key: "stt",
        width: 30,
        render: (_text: string, _record: any, index: number) => <div>{index + 1}</div>,
    },
    {
        title: "Tên nhân viên",
        dataIndex: "hoVaTen",
        key: "hoVaTen",
        width: 100,
        render: (text: string, record: ViewNhanVien) => (
            <div>
                <div>
                    <Text strong>{text}</Text>
                </div>
                <div>
                    <Text type="secondary">@{record.userName}</Text>
                </div>
            </div>
        ),
    },
    {
        title: "Tên Phòng Ban",
        dataIndex: "tenPhongBan",
        key: "tenPhongBan",
        width: 100,
        render: (text: string) => <div>{text || "-"}</div>,
    },
    {
        title: "Vị trí làm việc",
        dataIndex: "tenViTriLamViec",
        key: "tenViTriLamViec",
        width: 150,
        render: (text: string) => <div>{text || "-"}</div>,
    },
    {
        title: "Nhân viên",
        dataIndex: "isNhanVienCongTy",
        key: "isNhanVienCongTy",
        width: 50,
        render: (text: boolean) => (text === true ? <Tag color="#2db7f5">{"Yes"}</Tag> : <Tag color="red">{"No"}</Tag>),
    },
    {
        title: "Đăng nhập",
        dataIndex: "retire",
        key: "retire",
        width: 50,
        render: (text: boolean) => (text === false ? <Tag color="#2db7f5">{"Yes"}</Tag> : <Tag color="red">{"No"}</Tag>),
    },
];
export default UserColumn;
