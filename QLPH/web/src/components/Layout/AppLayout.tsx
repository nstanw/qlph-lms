import { Layout, Spin } from "antd";
import { observer } from "mobx-react";
import * as React from "react";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate, useLocation } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import ProtectedRoute from "../../components/Router/ProtectedRoute";
import { useStore } from "../../helpers/use-store";
import utils from "../../utils/utils";
import "./AppLayout.less";
import Menu from "../Menu";
const { Content } = Layout;

interface IAppLayoutProps {
    children: React.ReactNode;
}

function InitializeApp() {
    const { sessionStore } = useStore();

    useEffect(() => {
        (async function run() {
            await sessionStore.getAllAbpUserConfigurationService();
            await sessionStore.getCurrentLoginInformations();
        })();
    }, [sessionStore]);

    return null; // Component này không render gì cả
}

function AuthLoader() {
    const { authenticationStore, sessionStore } = useStore();

    useEffect(() => {
        const oldToken = window.localStorage.getItem("accessToken");
        if (oldToken) {
            authenticationStore.setToken(oldToken);
        }

        if (sessionStore) {
            const oldPermission = window.localStorage.getItem("allPermissions");
            if (oldPermission) {
                sessionStore.setAllPermissions(oldPermission);
            }

            const grantedPermissions = window.localStorage.getItem("grantedPermissions");
            if (grantedPermissions) {
                sessionStore.setGrantedPermissions(grantedPermissions);
            }
        }
    }, [authenticationStore, sessionStore]);

    return null; // Component này không render gì cả
}

const AppLayout = observer(({ children }: IAppLayoutProps) => {
    const location = useLocation();
    const { sessionStore } = useStore();

    const layout2 = (
        <ProtectedRoute>
            <>
                <Helmet>
                    <title>{utils.getPageTitle(location.pathname)}</title>
                </Helmet>
                <Layout style={{ minHeight: "100vh" }}>
                    <Menu />
                    <Header />
                    <Content style={{ margin: 16 }}>
                        <>{children}</>
                    </Content>
                    <Layout.Footer style={{ textAlign: "center" }}>
                        <Footer />
                    </Layout.Footer>
                </Layout>
            </>
        </ProtectedRoute>
    );

    return (
        <>
            <InitializeApp />
            <AuthLoader />
            <Spin spinning={sessionStore.isLoading}>
                <>
                    <Helmet>
                        <title>{utils.getPageTitle(location.pathname)}</title>
                    </Helmet>
                    {layout2}
                </>
            </Spin>
        </>
    );
});

export default AppLayout;
