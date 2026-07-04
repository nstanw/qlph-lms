// import { StrictMode } from "react";
import { ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { StoreProvider } from "./helpers/store-provider.ts";
import "./index.css";
import MainStore from "./stores/mainStore";
import { PrimeReactProvider } from "primereact/api";
import "primereact/resources/themes/bootstrap4-light-blue/theme.css";

const stores = new MainStore();

createRoot(document.getElementById("root")!).render(
    <StoreProvider value={stores}>
        {/* <StrictMode> */}
        <ConfigProvider locale={viVN}>
            <PrimeReactProvider>
                <App />
            </PrimeReactProvider>
        </ConfigProvider>
        {/* </StrictMode> */}
    </StoreProvider>,
);
