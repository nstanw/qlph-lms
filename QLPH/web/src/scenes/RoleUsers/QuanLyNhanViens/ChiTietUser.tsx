import { ArrowLeftOutlined, EditOutlined, KeyOutlined, SaveOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, DatePicker, Descriptions, Form, Input, InputNumber, List, Modal, Row, Spin, Typography, message } from "antd";
import dayjs from "dayjs";
import { observer } from "mobx-react";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../../../helpers/use-store";
import nhanVienService from "../../../services/nhanViens/nhanVienService";
import { formatCommaNumber } from "../../../utils/number";
import DialogListRoles from "./components/dialogListRoles";
import { ViewNhanVien } from "../../../services/nhanViens/dto/ViewNhanVien";
import { UpdateInfoNhanVienInput } from "../../../services/nhanViens/dto/UpdateInfoNhanVienInput";
import PhongBanSelect from "../../../components/NhanViens/phongBanSelect";
import ViTriLamViecSelect from "../../../components/Selector/ViTriLamViec/ViTriLamViecSelect";
import { ViewViTriLamViec } from "../../../services/viTriLamViecs/dtos/ViewViTriLamViec";
import { LabeledValue } from "antd/es/select";

const { Title } = Typography;

interface IChiTietUser {}

const layout = {
    labelCol: { span: 8 },
    wrapperCol: { span: 16 },
};

const ChiTietUser: React.FC<IChiTietUser> = observer(() => {
    const { userId } = useParams<{ userId: string }>();
    const navigate = useNavigate();
    const { sessionStore } = useStore();

    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [userDetail, setUserDetail] = useState<ViewNhanVien>();
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [roleNames, setRoleNames] = useState<string[]>([]);
    const [visibleDialogListRoles, setVisibleDialogListRoles] = useState(false);
    const [isRetire, setIsRetire] = useState(false);
    const [isNhanVienCongTy, setIsNhanVienCongTy] = useState(false);
    const [selectedViTriLamViec, setSelectedViTriLamViec] = useState<ViewViTriLamViec | undefined>();
    const [maViTriLamViec, setMaViTriLamViec] = useState<number | undefined>();

    const getUserDetail = useCallback(async () => {
        if (!userId) return;
        try {
            setIsLoading(true);
            const result = await nhanVienService.get({ id: parseInt(userId) });
            const roleNames = await nhanVienService.getRoles(parseInt(userId));
            setUserDetail(result);
            setIsRetire(result.retire);
            setIsNhanVienCongTy(result.isNhanVienCongTy || false);
            setMaViTriLamViec(result.maViTriLamViec);

            setRoleNames(roleNames);

            // Use setTimeout to ensure form is mounted before setting values
            setTimeout(() => {
                const formValues = {
                    ...result,
                    ngayBatDauLamViec: result.ngayBatDauLamViec ? dayjs(result.ngayBatDauLamViec) : null,
                    ngayKetThucLamViec: result.ngayKetThucLamViec ? dayjs(result.ngayKetThucLamViec) : null,
                    // Set selector values - use the actual IDs for the keys
                    maPhongBan: result.mapb && result.mapb ? { key: result.mapb, value: result.mapb, label: result.tenPhongBan } : undefined,
                    maViTriLamViec:
                        result.maViTriLamViec && result.maViTriLamViec
                            ? { key: result.maViTriLamViec, value: result.maViTriLamViec, label: result.tenViTriLamViec }
                            : undefined,
                };
                form.setFieldsValue(formValues);
            }, 0);
        } catch (error) {
            console.error("Failed to get user detail: ", error);
            message.error("Không thể tải thông tin người dùng");
        } finally {
            setIsLoading(false);
        }
    }, [userId, form]);

    const handleSave = useCallback(async () => {
        if (!userDetail) return;

        try {
            setIsSaving(true);
            const formData = form.getFieldsValue();
            const input: UpdateInfoNhanVienInput = {
                maNhanVien: userDetail.maNhanVien,
                maPhongBan: formData.maPhongBan?.value,
                hoVaTen: formData.hoVaTen,
                stt: formData.stt || 0,
                maViTriLamViec: maViTriLamViec || 0,
                ngayBatDauLamViec: formData.ngayBatDauLamViec?.toDate(),
                isNhanVienCongTy: isNhanVienCongTy,
                ngayKetThucLamViec: formData.ngayKetThucLamViec?.toDate(),
                retire: isRetire,
            };

            await nhanVienService.updateInfoNhanVien(input);
            message.success("Cập nhật thông tin thành công");
            setIsEditing(false);
            await getUserDetail(); // Refresh data
        } catch (error) {
            console.error("Failed to update user: ", error);
            message.error("Có lỗi xảy ra khi cập nhật thông tin");
        } finally {
            setIsSaving(false);
        }
    }, [userDetail, form, isNhanVienCongTy, maViTriLamViec, isRetire, getUserDetail]);

    const onChangeRetire = useCallback((e: any) => {
        setIsRetire(!e.target.checked);
    }, []);

    const onChangeNhanVienCongTy = useCallback((e: any) => {
        setIsNhanVienCongTy(e.target.checked);
    }, []);

    const handleResetPassword = useCallback(async () => {
        if (!userDetail) return;

        Modal.confirm({
            title: "Đặt lại mật khẩu",
            content: 'Bạn có chắc chắn muốn đặt lại mật khẩu về "123456" cho người dùng này?',
            onOk: async () => {
                try {
                    await nhanVienService.resetPassword({ userId: userDetail.id });
                    message.success("Đặt lại mật khẩu thành công. Mật khẩu mới là: 123456");
                } catch (error) {
                    console.error("Failed to reset password: ", error);
                    message.error("Có lỗi xảy ra khi đặt lại mật khẩu");
                }
            },
        });
    }, [userDetail]);

    const handleViTriLamViecChange = useCallback(async (props: { value: LabeledValue; object?: ViewViTriLamViec }) => {
        if (props.object) {
            setSelectedViTriLamViec(props.object);
            setMaViTriLamViec(props.object.maViTriLamViec);
        } else {
            setSelectedViTriLamViec(undefined);
            setMaViTriLamViec(undefined);
        }
    }, []);

    useEffect(() => {
        getUserDetail();
    }, [getUserDetail]);

    useEffect(() => {
        sessionStore.setTitle(`Chi tiết người dùng: ${userDetail?.userName || ""}`);
    }, [sessionStore, userDetail]);

    if (!userId) {
        return <div>Không tìm thấy ID người dùng</div>;
    }

    return (
        <>
            <Card>
                <Row style={{ marginBottom: 16 }}>
                    <Col span={18}>
                        <Button
                            icon={<ArrowLeftOutlined />}
                            onClick={() => {
                                // Preserve filter and pagination state when going back
                                const urlParams = new URLSearchParams(window.location.search);
                                const backUrl = urlParams.toString() ? `/RoleUsers/Users?${urlParams.toString()}` : "/RoleUsers/Users";
                                navigate(backUrl);
                            }}
                        >
                            Quay lại danh sách
                        </Button>
                    </Col>
                    <Col span={6} style={{ textAlign: "right" }}>
                        {!isEditing ? (
                            <>
                                <Button icon={<KeyOutlined />} onClick={handleResetPassword} style={{ marginRight: 8 }}>
                                    Đặt lại mật khẩu
                                </Button>
                                <Button type="primary" icon={<EditOutlined />} onClick={() => setIsEditing(true)}>
                                    Chỉnh sửa
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    onClick={() => {
                                        setIsEditing(false);
                                        getUserDetail(); // Reset form
                                    }}
                                    style={{ marginRight: 8 }}
                                >
                                    Hủy
                                </Button>
                                <Button type="primary" icon={<SaveOutlined />} onClick={handleSave} loading={isSaving}>
                                    Lưu
                                </Button>
                            </>
                        )}
                    </Col>
                </Row>

                <Spin spinning={isLoading}>
                    {userDetail && (
                        <Row gutter={24}>
                            <Col span={16}>
                                <Title level={3}>Thông tin người dùng</Title>
                                {!isEditing ? (
                                    <Descriptions bordered column={2}>
                                        <Descriptions.Item label="Tên đăng nhập">{userDetail.userName}</Descriptions.Item>
                                        <Descriptions.Item label="Họ và tên">{userDetail.hoVaTen}</Descriptions.Item>
                                        <Descriptions.Item label="Tên Phòng Ban">{userDetail.tenPhongBan || "-"}</Descriptions.Item>
                                        <Descriptions.Item label="Vị trí làm việc">{userDetail.tenViTriLamViec || "-"}</Descriptions.Item>
                                        <Descriptions.Item label="Ngày Bắt Đầu Làm Việc">
                                            {userDetail.ngayBatDauLamViec ? new Date(userDetail.ngayBatDauLamViec).toLocaleDateString("vi-VN") : "-"}
                                        </Descriptions.Item>
                                        <Descriptions.Item label="Ngày Kết Thúc Làm Việc">
                                            {userDetail.ngayKetThucLamViec
                                                ? new Date(userDetail.ngayKetThucLamViec).toLocaleDateString("vi-VN")
                                                : "-"}
                                        </Descriptions.Item>
                                        <Descriptions.Item label="STT">{userDetail.stt || "-"}</Descriptions.Item>
                                        <Descriptions.Item label="Nhân viên công ty">
                                            {userDetail.isNhanVienCongTy ? "Hoạt động" : "Không hoạt động"}
                                        </Descriptions.Item>
                                        <Descriptions.Item label="Trạng thái">{userDetail.retire ? "Nghỉ" : "Hoạt động"}</Descriptions.Item>
                                    </Descriptions>
                                ) : (
                                    <Form form={form} layout="horizontal" {...layout}>
                                        <Form.Item label="Tên đăng nhập" name="userName" rules={[{ required: true }]}>
                                            <Input />
                                        </Form.Item>
                                        <Form.Item label="Họ và tên" name="hoVaTen" rules={[{ required: true }]}>
                                            <Input />
                                        </Form.Item>
                                        <Form.Item label="Tên Phòng Ban" name="maPhongBan">
                                            <PhongBanSelect style={{ width: "100%" }} />
                                        </Form.Item>
                                        <Form.Item label="Ngày Bắt Đầu Làm Việc" name="ngayBatDauLamViec">
                                            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Chọn ngày bắt đầu làm việc" />
                                        </Form.Item>
                                        <Form.Item label="Ngày Kết Thúc Làm Việc" name="ngayKetThucLamViec">
                                            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Chưa có ngày kết thúc làm việc" />
                                        </Form.Item>
                                        <Form.Item label="Vị trí làm việc" name="maViTriLamViec">
                                            <ViTriLamViecSelect
                                                onChange={handleViTriLamViecChange}
                                                value={
                                                    selectedViTriLamViec
                                                        ? {
                                                              key: String(selectedViTriLamViec.maViTriLamViec),
                                                              value: selectedViTriLamViec.maViTriLamViec,
                                                              label: selectedViTriLamViec.tenViTriLamViec,
                                                          }
                                                        : undefined
                                                }
                                                style={{ width: "100%" }}
                                            />
                                        </Form.Item>
                                        <Form.Item label="STT" name="stt">
                                            <InputNumber style={{ width: "100%" }} min={0} placeholder="Nhập số thứ tự" />
                                        </Form.Item>
                                        <Form.Item label="Nhân viên công ty" name="isNhanVienCongTy">
                                            <Checkbox checked={isNhanVienCongTy} onChange={onChangeNhanVienCongTy}>
                                                Hoạt động
                                            </Checkbox>
                                        </Form.Item>

                                        <Form.Item label="Trạng thái đăng nhập" name="isRetire">
                                            <Checkbox checked={!isRetire} onChange={onChangeRetire}>
                                                Hoạt động
                                            </Checkbox>
                                        </Form.Item>
                                        <Form.Item label="Vai trò">
                                            <Button onClick={() => setVisibleDialogListRoles(true)}>Chọn vai trò</Button>
                                        </Form.Item>
                                    </Form>
                                )}
                            </Col>
                            <Col span={8}>
                                <Title level={4}>Danh sách vai trò</Title>
                                <List
                                    bordered
                                    dataSource={roleNames}
                                    renderItem={(item, index) => (
                                        <List.Item>
                                            {index + 1} - {item}
                                        </List.Item>
                                    )}
                                />
                            </Col>
                        </Row>
                    )}
                </Spin>
            </Card>

            <DialogListRoles
                visiable={visibleDialogListRoles}
                userId={userDetail?.id}
                onCancel={() => setVisibleDialogListRoles(false)}
                onOk={async (selectedRoles) => {
                    if (userDetail) {
                        try {
                            await nhanVienService.updateRoleOfUser({
                                userId: userDetail.id,
                                roleNames: selectedRoles,
                            });
                            message.success("Cập nhật quyền người dùng thành công");
                            setRoleNames(selectedRoles);
                            setVisibleDialogListRoles(false);
                        } catch (error) {
                            console.error("Failed to update user roles: ", error);
                            message.error("Có lỗi xảy ra khi cập nhật quyền người dùng");
                        }
                    }
                }}
                onChange={(values) => setRoleNames(values)}
            />
        </>
    );
});

export default ChiTietUser;
