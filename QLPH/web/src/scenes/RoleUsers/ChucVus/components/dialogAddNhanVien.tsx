import { Button, Form, message, Modal, Spin } from "antd";
import { LabeledValue } from "antd/lib/select";
import { observer } from "mobx-react-lite";
import React from "react";
import AllNhanVienSelect from "../../../../components/NhanViens/AllNhanVienSelect";
import ChucVuSelect from "../../../../components/Selector/ChucVu/chucVuSelect";
import PhongBanSelect from "../../../../components/Selector/PhongBans/phongBanSelect";
import userService from "../../../../services/user/userService";

interface IPhanCongKhaoSat {
    onOk: (values) => void;
    maChucVuRef: LabeledValue;
    maPhongBanRef: LabeledValue;
}

const DialogAddNhanVien: React.FC<IPhanCongKhaoSat> = observer(({ maChucVuRef, maPhongBanRef, onOk }) => {
    const [form] = Form.useForm();
    const [visiable, setVisiable] = React.useState(false);
    const [spinning, setSpinning] = React.useState(false);

    const [maChucVu, setMaChucVu] = React.useState<any>();
    const [maPhongban, setMaPhongban] = React.useState<any>();
    const [maNhanVien, setMaNhanVien] = React.useState<any>();

    React.useEffect(() => {
        if (maChucVuRef && maPhongBanRef) {
            console.log("maChucVuRef", maChucVuRef);
            console.log("maPhongBanRef", maPhongBanRef);

            form.setFieldsValue({
                maChucVu: { label: maChucVuRef.label, value: maChucVuRef.value },
                maPhongBan: { label: maPhongBanRef.label, value: maPhongBanRef.value },
            });
            setMaPhongban(maPhongBanRef);
            setMaChucVu(maChucVuRef);
        }
    }, [visiable === true]);
    const onSave = async () => {
        form.validateFields().then(async (values) => {
            await onFinish(values);
        });
    };

    const handleCancel = () => {
        form.resetFields();
        setVisiable(false);
    };

    const onFinish = async (values: any) => {
        try {
            setSpinning(true);
            await userService.addNhanVien(maChucVu.value, maNhanVien.value, maPhongban.value);
            message.success("Thành công");
            form.resetFields();
            setVisiable(false);
            if (onOk) {
                onOk(values);
            }
            setSpinning(false);
        } catch (error) {
            message.error("Đã xảy ra lỗi");
            setSpinning(false);
        }
    };

    return (
        <>
            <Button onClick={() => setVisiable(true)}>Thêm nhân viên</Button>
            <Modal
                title="Thêm nhân viên"
                open={visiable}
                onCancel={() => setVisiable(false)}
                footer={[
                    <Button key={"close"} onClick={handleCancel}>
                        Đóng
                    </Button>,
                    <Button key={"add"} type="primary" onClick={onSave}>
                        Thêm mới
                    </Button>,
                ]}
                width="50%"
            >
                <Spin spinning={spinning}>
                    <Form form={form} onFinish={onFinish} style={{ maxWidth: 600 }}>
                        <Form.Item name="maPhongBan" label="Phòng ban" rules={[{ required: true }]} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }}>
                            <PhongBanSelect onChange={(value) => setMaPhongban(value)} />
                        </Form.Item>
                        <Form.Item name="maChucVu" label="Chức vụ" rules={[{ required: true }]} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }}>
                            <ChucVuSelect onChange={(value) => setMaChucVu(value)}></ChucVuSelect>
                        </Form.Item>
                        <Form.Item name="maNhanVien" label="Nhân viên" rules={[{ required: true }]} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }}>
                            <AllNhanVienSelect onChange={(value) => setMaNhanVien(value)}></AllNhanVienSelect>
                        </Form.Item>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});

export default DialogAddNhanVien;
