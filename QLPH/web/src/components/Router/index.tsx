import { Route, BrowserRouter as Routers, Routes } from "react-router-dom";
import { appRouters, userRouter } from "./router.config";
import AppLayout from "../Layout/AppLayout";
import UserLayout from "../Layout/UserLayout";

// fix warning  v7_startTransition  react-router-dom v6
const routerFutureConfig = {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
};
interface RouteConfig {
    path: string;
    component: React.ComponentType;
}

const Router: React.FC = () => {
    const renderRoute = (route: RouteConfig, idx: number, Layout: any) => {
        //  fix wanrring path không có component
        if (!route.component) return null;
        const Page = route.component;
        return (
            <Route
                key={`route-${idx}`}
                path={route.path}
                element={
                    <Layout>
                        <Page />
                    </Layout>
                }
            />
        );
    };

    return (
        <Routers future={routerFutureConfig}>
            <Routes>
                {userRouter.map((route: RouteConfig, idx) => renderRoute(route, idx, UserLayout))}
                {appRouters.map((route: RouteConfig, idx) => renderRoute(route, idx, AppLayout))}
            </Routes>
        </Routers>
    );
};

export default Router;
