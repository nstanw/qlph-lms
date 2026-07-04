import { Col } from "antd";
import { observer } from "mobx-react";
import { Helmet } from "react-helmet-async";
import { Navigate, useLocation } from "react-router-dom";
import utils from "../../utils/utils";
import Footer from "../Footer";
import "./UserLayout.less";

interface IUserLayoutProps {
    children: React.ReactNode;
}

const UserLayout = observer(({ children }: IUserLayoutProps) => {
    const location = useLocation();
    return (
        <>
            <Helmet>
                <title>{utils.getPageTitle(location.pathname)}</title>
            </Helmet>
            <Col className="container">
                {location.pathname === "/user" && <Navigate to="/user/login" />}
                <>{children}</>
                <Footer />
            </Col>
        </>
    );
});

export default UserLayout;
