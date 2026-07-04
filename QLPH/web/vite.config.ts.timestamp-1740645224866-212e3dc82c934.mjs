// vite.config.ts
import { defineConfig } from "file:///D:/PROJECT/NAW/erp-client-web-react_M2/node_modules/vite/dist/node/index.js";
import react from "file:///D:/PROJECT/NAW/erp-client-web-react_M2/node_modules/@vitejs/plugin-react/dist/index.mjs";
import vitePluginImp from "file:///D:/PROJECT/NAW/erp-client-web-react_M2/node_modules/vite-plugin-imp/dist/index.mjs";
var vite_config_default = defineConfig({
  server: {
    port: 3e3,
    host: true,
    open: true
  },
  optimizeDeps: {
    include: ["pdfjs-dist", "react-data-grid"]
  },
  plugins: [
    react(),
    vitePluginImp({
      libList: [
        {
          libName: "antd"
          //  style: (name) => `antd/es/${name}/style/index`, // timepicker không có style trong nide module nên báo warring ở terminal
        }
      ]
    })
  ],
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        // cho phép antd xử lý Less
        modifyVars: {
          // Tùy chỉnh biến Less của antd tại đây
          "@primary-color": "#1DA57A",
          "@screen-sm": "576px",
          "@layout-body-background": "#f0f2f5",
          // Màu nền mặc định
          "@screen-md-min": "768px",
          // Breakpoint cho màn hình medium
          "@heading-color": "rgba(0, 0, 0, 0.85)",
          // Màu tiêu đề
          "@font-size-base": "14px",
          // Kích thước font cơ bản
          "@text-color-secondary": "rgba(0, 0, 0, 0.45)"
          // Màu chữ thứ cấp
        },
        paths: ["./node_modules"]
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxQUk9KRUNUXFxcXE5BV1xcXFxlcnAtY2xpZW50LXdlYi1yZWFjdF9NMlwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcUFJPSkVDVFxcXFxOQVdcXFxcZXJwLWNsaWVudC13ZWItcmVhY3RfTTJcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6L1BST0pFQ1QvTkFXL2VycC1jbGllbnQtd2ViLXJlYWN0X00yL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSBcInZpdGVcIjtcclxuaW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdFwiO1xyXG5pbXBvcnQgdml0ZVBsdWdpbkltcCBmcm9tIFwidml0ZS1wbHVnaW4taW1wXCI7XHJcblxyXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gICAgc2VydmVyOiB7XHJcbiAgICAgICAgcG9ydDogMzAwMCxcclxuICAgICAgICBob3N0OiB0cnVlLFxyXG4gICAgICAgIG9wZW46IHRydWUsXHJcbiAgICB9LFxyXG4gICAgb3B0aW1pemVEZXBzOiB7XHJcbiAgICAgICAgaW5jbHVkZTogW1wicGRmanMtZGlzdFwiLCBcInJlYWN0LWRhdGEtZ3JpZFwiXSxcclxuICAgIH0sXHJcbiAgICBwbHVnaW5zOiBbXHJcbiAgICAgICAgcmVhY3QoKSxcclxuICAgICAgICB2aXRlUGx1Z2luSW1wKHtcclxuICAgICAgICAgICAgbGliTGlzdDogW1xyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIGxpYk5hbWU6IFwiYW50ZFwiLFxyXG4gICAgICAgICAgICAgICAgICAgIC8vICBzdHlsZTogKG5hbWUpID0+IGBhbnRkL2VzLyR7bmFtZX0vc3R5bGUvaW5kZXhgLCAvLyB0aW1lcGlja2VyIGtoXHUwMEY0bmcgY1x1MDBGMyBzdHlsZSB0cm9uZyBuaWRlIG1vZHVsZSBuXHUwMEVBbiBiXHUwMEUxbyB3YXJyaW5nIFx1MUVERiB0ZXJtaW5hbFxyXG4gICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgXSxcclxuICAgICAgICB9KSxcclxuICAgIF0sXHJcbiAgICBjc3M6IHtcclxuICAgICAgICBwcmVwcm9jZXNzb3JPcHRpb25zOiB7XHJcbiAgICAgICAgICAgIGxlc3M6IHtcclxuICAgICAgICAgICAgICAgIGphdmFzY3JpcHRFbmFibGVkOiB0cnVlLCAvLyBjaG8gcGhcdTAwRTlwIGFudGQgeFx1MUVFRCBsXHUwMEZEIExlc3NcclxuICAgICAgICAgICAgICAgIG1vZGlmeVZhcnM6IHtcclxuICAgICAgICAgICAgICAgICAgICAvLyBUXHUwMEY5eSBjaFx1MUVDOW5oIGJpXHUxRUJGbiBMZXNzIGNcdTFFRTdhIGFudGQgdFx1MUVBMWkgXHUwMTExXHUwMEUyeVxyXG4gICAgICAgICAgICAgICAgICAgIFwiQHByaW1hcnktY29sb3JcIjogXCIjMURBNTdBXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgXCJAc2NyZWVuLXNtXCI6IFwiNTc2cHhcIixcclxuICAgICAgICAgICAgICAgICAgICBcIkBsYXlvdXQtYm9keS1iYWNrZ3JvdW5kXCI6IFwiI2YwZjJmNVwiLCAvLyBNXHUwMEUwdSBuXHUxRUMxbiBtXHUxRUI3YyBcdTAxMTFcdTFFQ0JuaFxyXG4gICAgICAgICAgICAgICAgICAgIFwiQHNjcmVlbi1tZC1taW5cIjogXCI3NjhweFwiLCAvLyBCcmVha3BvaW50IGNobyBtXHUwMEUwbiBoXHUwMEVDbmggbWVkaXVtXHJcbiAgICAgICAgICAgICAgICAgICAgXCJAaGVhZGluZy1jb2xvclwiOiBcInJnYmEoMCwgMCwgMCwgMC44NSlcIiwgLy8gTVx1MDBFMHUgdGlcdTAwRUF1IFx1MDExMVx1MUVDMVxyXG4gICAgICAgICAgICAgICAgICAgIFwiQGZvbnQtc2l6ZS1iYXNlXCI6IFwiMTRweFwiLCAvLyBLXHUwMEVEY2ggdGhcdTAxQjBcdTFFREJjIGZvbnQgY1x1MDFBMSBiXHUxRUEzblxyXG4gICAgICAgICAgICAgICAgICAgIFwiQHRleHQtY29sb3Itc2Vjb25kYXJ5XCI6IFwicmdiYSgwLCAwLCAwLCAwLjQ1KVwiLCAvLyBNXHUwMEUwdSBjaFx1MUVFRiB0aFx1MUVFOSBjXHUxRUE1cFxyXG4gICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgIHBhdGhzOiBbXCIuL25vZGVfbW9kdWxlc1wiXSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICB9LFxyXG4gICAgfSxcclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBNFMsU0FBUyxvQkFBb0I7QUFDelUsT0FBTyxXQUFXO0FBQ2xCLE9BQU8sbUJBQW1CO0FBRzFCLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQ3hCLFFBQVE7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxFQUNWO0FBQUEsRUFDQSxjQUFjO0FBQUEsSUFDVixTQUFTLENBQUMsY0FBYyxpQkFBaUI7QUFBQSxFQUM3QztBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ0wsTUFBTTtBQUFBLElBQ04sY0FBYztBQUFBLE1BQ1YsU0FBUztBQUFBLFFBQ0w7QUFBQSxVQUNJLFNBQVM7QUFBQTtBQUFBLFFBRWI7QUFBQSxNQUNKO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDTDtBQUFBLEVBQ0EsS0FBSztBQUFBLElBQ0QscUJBQXFCO0FBQUEsTUFDakIsTUFBTTtBQUFBLFFBQ0YsbUJBQW1CO0FBQUE7QUFBQSxRQUNuQixZQUFZO0FBQUE7QUFBQSxVQUVSLGtCQUFrQjtBQUFBLFVBQ2xCLGNBQWM7QUFBQSxVQUNkLDJCQUEyQjtBQUFBO0FBQUEsVUFDM0Isa0JBQWtCO0FBQUE7QUFBQSxVQUNsQixrQkFBa0I7QUFBQTtBQUFBLFVBQ2xCLG1CQUFtQjtBQUFBO0FBQUEsVUFDbkIseUJBQXlCO0FBQUE7QUFBQSxRQUM3QjtBQUFBLFFBQ0EsT0FBTyxDQUFDLGdCQUFnQjtBQUFBLE1BQzVCO0FBQUEsSUFDSjtBQUFBLEVBQ0o7QUFDSixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
