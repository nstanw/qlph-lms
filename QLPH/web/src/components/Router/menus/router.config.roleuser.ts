import ChucVus from "../../../scenes/RoleUsers/ChucVus";
import Users from "../../../scenes/RoleUsers/QuanLyNhanViens";
import ChiTietUser from "../../../scenes/RoleUsers/QuanLyNhanViens/ChiTietUser";
import Roles from "../../../scenes/RoleUsers/Roles";

export const roleUserRouters: any = [
    {
        path: "/RoleUsers/ChucVus",
        permission: "Pages.ChucVus",
        title: "Chức vụ",
        icon: "tags",
        name: "ChucVus",
        showInMenu: true,
        component: ChucVus,
        menu: "Quản trị hệ thống",
        group: "Phân quyền",
    },
    {
        path: "/RoleUsers/Roles",
        permission: "Pages.Users",
        title: "Roles",
        icon: "tags",
        name: "Roles",
        showInMenu: true,
        component: Roles,
        menu: "Quản trị hệ thống",
        group: "Phân quyền",
    },
    {
        path: "/RoleUsers/Users",
        permission: "Pages.Roles",
        title: "Users",
        icon: "tags",
        name: "Users",
        showInMenu: true,
        component: Users,
        menu: "Quản trị hệ thống",
        group: "Phân quyền",
    },
    {
        path: "/RoleUsers/User/:userId",
        permission: "Pages.Users",
        title: "Chi tiết nhân viên",
        icon: "tags",
        name: "ChiTietUser",
        showInMenu: false,
        component: ChiTietUser,
        menu: "Quản trị hệ thống",
        group: "Phân quyền",
    },
];
