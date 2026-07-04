import Dashboard from "../../../scenes/QLPH/Dashboard";
import Schedule from "../../../scenes/QLPH/Schedule";
import HomeworkSchool from "../../../scenes/QLPH/HomeworkSchool";
import Grades from "../../../scenes/QLPH/Grades";
import Tutoring from "../../../scenes/QLPH/Tutoring";

export const qlphRouters: any = [
    {
        path: "/qlph/dashboard",
        permission: "",
        title: "Tổng quan Dashboard",
        icon: "dashboard",
        showInMenu: true,
        component: Dashboard,
        menu: "Phụ huynh QLPH",
        group: "Tổng quan",
    },
    {
        path: "/qlph/schedule",
        permission: "",
        title: "Thời khóa biểu",
        icon: "calendar",
        showInMenu: true,
        component: Schedule,
        menu: "Phụ huynh QLPH",
        group: "Nghiệp vụ",
    },
    {
        path: "/qlph/homework-school",
        permission: "",
        title: "Bài tập trường phổ thông",
        icon: "book",
        showInMenu: true,
        component: HomeworkSchool,
        menu: "Phụ huynh QLPH",
        group: "Nghiệp vụ",
    },
    {
        path: "/qlph/grades",
        permission: "",
        title: "Điểm số & Cảnh báo",
        icon: "line-chart",
        showInMenu: true,
        component: Grades,
        menu: "Phụ huynh QLPH",
        group: "Nghiệp vụ",
    },
    {
        path: "/qlph/tutoring",
        permission: "",
        title: "Lớp học thêm cá nhân",
        icon: "trophy",
        showInMenu: true,
        component: Tutoring,
        menu: "Phụ huynh QLPH",
        group: "Nghiệp vụ",
    },
];
