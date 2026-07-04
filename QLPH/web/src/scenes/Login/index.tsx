import './index.less';
import * as React from 'react';
import { Col, Card, Form, Input, Button, Row, Checkbox } from 'antd';
import { useLocation } from 'react-router-dom';
import { useStore } from '../../helpers/use-store';
import LoginModel from '../../models/Login/loginModel';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import userService from '../../services/user/userService';
import DialogChangePassword from '../../components/Header/dialogChangePassword';

const Login = () => {
    const [form] = Form.useForm();
    const [checkedRemember, setChecked] = React.useState(false);
    const [isloading, setIsLoading] = React.useState(false);
    const [visiableDialogChangePassword, setVisiableDialogChangePassword] = React.useState(false);
    const location: any = useLocation();
    const { authenticationStore, sessionStore } = useStore();
    const handleSubmit = async (_e: any) => {
        if (form.getFieldsError().filter(({ errors }) => errors.length).length === 0) {
            const values = form.getFieldsValue();
            try {
                setIsLoading(true);
                await authenticationStore!.login({
                    ...new LoginModel(),
                    userNameOrEmailAddress: values.userNameOrEmailAddress,
                    password: values.password,
                    rememberMe: checkedRemember,
                    typeDevice: 'WEB',
                });
                setIsLoading(false);
                // const needsPasswordChange = await userService.needsPasswordChange();
                // if (needsPasswordChange) {
                //     setVisiableDialogChangePassword(true);
                // } else {
                sessionStorage.setItem('rememberMe', '1');
                let { state } = location;
                window.location = state ? state.from.pathname : '/qlph/dashboard';
                // }

                await sessionStore!.getAllAbpUserConfigurationService();

            } catch (error) {
                setIsLoading(false);
            }
        }
    };

    const loginChange = () => {
        setChecked(!checkedRemember);
    };

    return (
        <Row>
            <Col xs={24} sm={24} md={24} lg={12} xl={{ span: 6, offset: 9 }} style={{ marginTop: 20 }}>
                <Card>
                    <h3>Đăng nhập</h3>
                    <p>Phần mềm quản lý công việc Tuấn Anh Solutions</p>
                    <Form form={form} name="basic" onFinish={handleSubmit}>
                        <Form.Item name="userNameOrEmailAddress" rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}>
                            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Tên đăng nhập " />
                        </Form.Item>
                        <Form.Item name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}>
                            <Input prefix={<LockOutlined className="site-form-item-icon" />} type="password" placeholder="Mật khẩu" />
                        </Form.Item>
                        <Form.Item name="remember" valuePropName="checked">
                            <Checkbox checked={checkedRemember} onChange={() => loginChange()}>
                                Nhớ đăng nhập
                            </Checkbox>
                        </Form.Item>
                        <Form.Item shouldUpdate={true}>
                            {() => (
                                <Button
                                    loading={isloading}
                                    type="primary"
                                    htmlType="submit"
                                    className="login-form-button"
                                    disabled={
                                        !form.isFieldsTouched(['userNameOrEmailAddress', 'password']) ||
                                        form.getFieldsError().filter(({ errors }) => errors.length).length > 0
                                    }
                                >
                                    Đăng nhập
                                </Button>
                            )}
                        </Form.Item>
                    </Form>
                </Card>
            </Col>
            <DialogChangePassword
                visiable={visiableDialogChangePassword}
                onCancel={() => setVisiableDialogChangePassword(false)}
                onOk={() => {
                    setVisiableDialogChangePassword(false);
                    sessionStorage.setItem('rememberMe', '1');
                    let { state } = location;
                    window.location = state ? state.from.pathname : '/qlph/dashboard';
                }}
            />
        </Row>
    );
};

export default Login;
