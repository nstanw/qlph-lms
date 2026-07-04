import { Button, DatePicker, Form, Modal, message } from "antd";
import dayjs from "dayjs";
import { observer } from "mobx-react";
import React, { useCallback, useState } from "react";
import nhanVienService from "../../../../services/nhanViens/nhanVienService";

interface IDialogBaoNghi {
    visible: boolean;
    maNhanVien: string;
    onCancel: () => void;
    onOk: () => void;
}

const DialogBaoNghi: React.FC<IDialogBaoNghi> = observer(({ visible, maNhanVien, onCancel, onOk }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSubmit = useCallback(
        async (values: any) => {
            try {
                setLoading(true);
                await nhanVienService.updateThoiGianKetThucLamViec({
                    maNhanVien,
                    ngayKetThucLamViec: values.ngayKetThuc.toDate(),
                });
                message.success("Báo nghỉ thành công");
                form.resetFields();
                onOk();
            } catch (error) {
                console.error("Failed to update:", error);
                message.error("Có lỗi xảy ra khi báo nghỉ");
            } finally {
                setLoading(false);
            }
        },
        [maNhanVien, form, onOk],
    );

    const handleCancel = useCallback(() => {
        form.resetFields();
        onCancel();
    }, [form, onCancel]);

    return (
        <Modal title="Báo nghỉ việc" open={visible} onCancel={handleCancel} footer={null} width={400}>
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                    ngayKetThuc: dayjs(),
                }}
            >
                <Form.Item
                    label="Ngày kết thúc làm việc"
                    name="ngayKetThuc"
                    rules={[{ required: true, message: "Vui lòng chọn ngày kết thúc làm việc" }]}
                >
                    <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Chọn ngày kết thúc" />
                </Form.Item>
                <Form.Item style={{ textAlign: "right", marginBottom: 0 }}>
                    <Button onClick={handleCancel} style={{ marginRight: 8 }}>
                        Hủy
                    </Button>
                    <Button type="primary" htmlType="submit" loading={loading}>
                        Lưu
                    </Button>
                </Form.Item>
            </Form>
        </Modal>
    );
});

export default DialogBaoNghi;
