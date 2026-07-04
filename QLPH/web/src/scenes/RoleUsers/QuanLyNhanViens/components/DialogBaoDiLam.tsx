import { Button, DatePicker, Form, Modal, message } from "antd";
import dayjs from "dayjs";
import { observer } from "mobx-react";
import React, { useCallback, useState } from "react";
import nhanVienService from "../../../../services/nhanViens/nhanVienService";

interface IDialogBaoDiLam {
    visible: boolean;
    maNhanVien: string;
    onCancel: () => void;
    onOk: () => void;
}

const DialogBaoDiLam: React.FC<IDialogBaoDiLam> = observer(({ visible, maNhanVien, onCancel, onOk }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSubmit = useCallback(
        async (values: any) => {
            try {
                setLoading(true);
                await nhanVienService.updateKhaiBaoDiLam({
                    maNhanVien,
                    ngayBatDauLamViec: values.ngayBatDau.toDate(),
                });
                message.success("Báo đi làm thành công");
                form.resetFields();
                onOk();
            } catch (error) {
                console.error("Failed to update:", error);
                message.error("Có lỗi xảy ra khi báo đi làm");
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
        <Modal title="Báo đi làm" open={visible} onCancel={handleCancel} footer={null} width={400}>
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                    ngayBatDau: dayjs(),
                }}
            >
                <Form.Item
                    label="Ngày bắt đầu làm việc"
                    name="ngayBatDau"
                    rules={[{ required: true, message: "Vui lòng chọn ngày bắt đầu làm việc" }]}
                >
                    <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Chọn ngày bắt đầu" />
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

export default DialogBaoDiLam;
