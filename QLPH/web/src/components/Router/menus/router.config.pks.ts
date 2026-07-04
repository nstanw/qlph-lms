import DatLich from "../../../scenes/PKS/DatLich";
import DanhSachLichHen from "../../../scenes/PKS/DanhSachLichHen";
import HangCho from "../../../scenes/PKS/HangCho";
import DoChiSo from "../../../scenes/PKS/DoChiSo";
import PhongKham from "../../../scenes/PKS/PhongKham";
import ThanhToan from "../../../scenes/PKS/ThanhToan";
import HoSoBenhNhan from "../../../scenes/PKS/HoSoBenhNhan";
import DanhMucDichVu from "../../../scenes/PKS/DanhMucDichVu";
import KhachHang from "../../../scenes/PKS/KhachHang";
import NhacHen from "../../../scenes/PKS/NhacHen";

export const pksRouters: any = [
    {
        path: "/pks/khach-hang",
        permission: "",
        title: "Quản lý khách hàng",
        icon: "usergroup-add",
        showInMenu: true,
        component: KhachHang,
        menu: "Phòng khám",
        group: "Quản lý",
    },
    {
        path: "/pks/nhac-hen",
        permission: "",
        title: "Nhắc hẹn khách hàng",
        icon: "notification",
        showInMenu: true,
        component: NhacHen,
        menu: "Phòng khám",
        group: "Quản lý",
    },
    {
        path: "/pks/dat-lich",
        permission: "",
        title: "Đặt lịch hẹn khám",
        icon: "calendar",
        showInMenu: true,
        component: DatLich,
        menu: "Phòng khám",
        group: "Nghiệp vụ",
    },
    {
        path: "/pks/danh-sach-lich-hen",
        permission: "",
        title: "Tiếp nhận bệnh nhân",
        icon: "team",
        showInMenu: true,
        component: DanhSachLichHen,
        menu: "Phòng khám",
        group: "Nghiệp vụ",
    },
    {
        path: "/pks/do-chi-so",
        permission: "",
        title: "Đo chỉ số sinh hiệu",
        icon: "heart",
        showInMenu: true,
        component: DoChiSo,
        menu: "Phòng khám",
        group: "Nghiệp vụ",
    },
    {
        path: "/pks/phong-kham",
        permission: "",
        title: "Phòng khám bác sĩ",
        icon: "user",
        showInMenu: true,
        component: PhongKham,
        menu: "Phòng khám",
        group: "Nghiệp vụ",
    },
    {
        path: "/pks/thanh-toan",
        permission: "",
        title: "Thanh toán hóa đơn",
        icon: "money-collect",
        showInMenu: true,
        component: ThanhToan,
        menu: "Phòng khám",
        group: "Nghiệp vụ",
    },
    {
        path: "/pks/hang-cho",
        permission: "",
        title: "Bảng hiển thị hàng chờ",
        icon: "number",
        showInMenu: true,
        component: HangCho,
        menu: "Phòng khám",
        group: "Màn hình chung",
    },
    {
        path: "/pks/ho-so-benh-nhan",
        permission: "",
        title: "Hồ sơ bệnh án",
        icon: "file-search",
        showInMenu: true,
        component: HoSoBenhNhan,
        menu: "Phòng khám",
        group: "Màn hình chung",
    },
    {
        path: "/pks/danh-muc-dich-vu",
        permission: "",
        title: "Danh mục dịch vụ",
        icon: "appstore",
        showInMenu: true,
        component: DanhMucDichVu,
        menu: "Phòng khám",
        group: "Cấu hình",
    },
];
