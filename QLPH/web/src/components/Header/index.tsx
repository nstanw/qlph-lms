import "./index.less";
import * as React from "react";
import { PageHeader } from "@ant-design/pro-layout";
import { Row, Button, Dropdown } from "antd";
import { observer } from "mobx-react";
import { useStore } from "../../helpers/use-store";
import DialogChangePassword from "./dialogChangePassword";

const Header = observer(() => {
    const { sessionStore } = useStore();
    const { user } = sessionStore!.currentLogin;
    const [visiableDialogChangePassword, setVisiableDialogChangePassword] = React.useState(false);

    React.useEffect(() => {
        (async function run() {
            sessionStore.getCurrentLoginInformations();
        })();
    }, [sessionStore]);

    const menuItems = [
        {
            key: "1",
            label: <span onClick={() => setVisiableDialogChangePassword(true)}>Đổi mật khẩu</span>,
        },
        {
            key: "2",
            label: <a href="/logout">Đăng xuất</a>,
        },
    ];

    return (
        <Row className={"header-container"}>
            <PageHeader
                ghost={true}
                style={{ width: "100%", padding: "16px 24px" }}
                onBack={() => {
                    window.history.back();
                }}
                title={sessionStore.title}
                subTitle={sessionStore.subTitle}
                extra={[
                    <Dropdown key="1" menu={{ items: menuItems }} placement="bottomLeft">
                        <Button type="primary">{user?.hoVaTen || user?.userName || ""}</Button>
                    </Dropdown>,
                ]}
            ></PageHeader>
            <DialogChangePassword
                visiable={visiableDialogChangePassword}
                onCancel={() => setVisiableDialogChangePassword(false)}
                onOk={() => {
                    setVisiableDialogChangePassword(false);
                    // sessionStore.getCurrentLoginInformations();
                }}
            />
        </Row>
    );
});

export default Header;
