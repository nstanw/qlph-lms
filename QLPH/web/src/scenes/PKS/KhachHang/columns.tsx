import { KhachHangDto } from "../../../services/pks/dto/pksDtos";

const columns = [
    {
        title: "STT",
        key: "stt",
        width: 60,
        render: (text: any, record: any, index: number) => index + 1,
    },
    {
        title: "Họ và tên",
        dataIndex: "hoTen",
        key: "hoTen",
        width: 180,
    },
    {
        title: "Số điện thoại",
        dataIndex: "soDienThoai",
        key: "soDienThoai",
        width: 120,
    },
    {
        title: "Ngày sinh",
        dataIndex: "ngaySinh",
        key: "ngaySinh",
        width: 120,
        render: (text: string) => {
            if (!text) return "";
            const date = new Date(text);
            const day = date.getDate().toString().padStart(2, "0");
            const month = (date.getMonth() + 1).toString().padStart(2, "0");
            const year = date.getFullYear();
            return `${day}/${month}/${year}`;
        }
    },
    {
        title: "Tuổi",
        key: "tuoi",
        width: 80,
        render: (_: any, record: any) => {
            if (!record.ngaySinh) return "";
            const birthYear = new Date(record.ngaySinh).getFullYear();
            const currentYear = new Date().getFullYear();
            return currentYear - birthYear;
        }
    },
    {
        title: "Giới tính",
        dataIndex: "gioiTinh",
        key: "gioiTinh",
        width: 90,
    },
    {
        title: "Địa chỉ",
        dataIndex: "diaChi",
        key: "diaChi",
    }
];

export default columns;
