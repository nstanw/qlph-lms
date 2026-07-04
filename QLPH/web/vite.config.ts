import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import vitePluginImp from "vite-plugin-imp";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    // Tải biến môi trường dựa trên mode (development, production)
    const env = loadEnv(mode, process.cwd());

    // Đọc port từ biến môi trường hoặc sử dụng giá trị mặc định 3000
    const port = parseInt(env.VITE_PORT || "3001", 10);

    return {
        server: {
            port: port,
            host: true,
            open: true,
        },
        optimizeDeps: {
            include: ["pdfjs-dist"],
            exclude: [],
        },
        plugins: [
            react(),
            vitePluginImp({
                libList: [
                    {
                        libName: "antd",
                        //  style: (name) => `antd/es/${name}/style/index`, // timepicker không có style trong nide module nên báo warring ở terminal
                    },
                ],
            }),
        ],
        css: {
            preprocessorOptions: {
                less: {
                    javascriptEnabled: true, // cho phép antd xử lý Less
                    modifyVars: {
                        // Tùy chỉnh biến Less của antd tại đây
                        "@primary-color": "#1DA57A",
                        "@screen-sm": "576px",
                        "@layout-body-background": "#f0f2f5", // Màu nền mặc định
                        "@screen-md-min": "768px", // Breakpoint cho màn hình medium
                        "@heading-color": "rgba(0, 0, 0, 0.85)", // Màu tiêu đề
                        "@font-size-base": "14px", // Kích thước font cơ bản
                        "@text-color-secondary": "rgba(0, 0, 0, 0.45)", // Màu chữ thứ cấp
                    },
                    paths: ["./node_modules"],
                },
            },
        },
    };
});
