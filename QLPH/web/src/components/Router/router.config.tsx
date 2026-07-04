import Exception from "../../scenes/Exception";
import Login from "../../scenes/Login";
import UserLayout from "../Layout/UserLayout";
import Logout from "../Logout";
import { roleUserRouters } from "./menus/router.config.roleuser";
import { pksRouters } from "./menus/router.config.pks";
import { qlphRouters } from "./menus/router.config.qlph";
import { Navigate } from "react-router-dom";

export const userRouter: any = [
    {
        path: "/user",
        name: "user",
        title: "User",
        component: UserLayout,
        isLayout: true,
        showInMenu: true,
    },
    {
        path: "/user/login",
        name: "login",
        title: "LogIn",
        component: Login,
        showInMenu: true,
    },
];

export const appRouters: any = [
    {
        path: "/logout",
        permission: "",
        title: "Logout",
        name: "logout",
        icon: "info-circle",
        showInMenu: false,
        component: Logout,
    },
    {
        path: "/",
        permission: "",
        title: "Trang chủ",
        name: "dashboard",
        icon: "info-circle",
        showInMenu: false,
        component: () => <Navigate to="/qlph/dashboard" replace />,
    },
    // PKS - Phòng Khám
    ...pksRouters,

    // Phân hệ QLPH - Quản lý Phụ huynh
    ...qlphRouters,

    // Quản trị hệ thống
    ...roleUserRouters,

    {
        path: "*",
        permission: "",
        title: "exception",
        name: "exception",
        icon: "info-circle",
        showInMenu: false,
        component: Exception,
    },
];

export const routers = [...userRouter, ...appRouters];
