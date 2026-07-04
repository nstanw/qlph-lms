import { Checkbox, Col, Form, Modal, Row, Spin } from "antd";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useStore } from "../../../../helpers/use-store";
import { GetRoles } from "../../../../services/user/dto/getRolesOuput";

const DialogListRoles = observer(({ visiable, userId, onCancel, onChange, onOk }) => {
    const [form] = Form.useForm();
    const { userStore } = useStore();
    const { editUser, roles } = userStore;
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [checkedValues, setCheckedValues] = useState<string[]>([]);
    const [LISTROLES, setLISTROLES] = useState<GetRoles[]>([]);

    const handleChangeCheckBox = (checkedValues) => {
        setCheckedValues(checkedValues);
    };

    const handleCancel = () => {
        setCheckedValues([]);
        if (onCancel) {
            onCancel();
        }
    };

    const onDone = () => {
        if (editUser) {
            editUser.roleNames = checkedValues;
        }
        onChange(checkedValues);
        if (onOk) {
            onOk(checkedValues);
        }
    };

    useEffect(() => {
        if (visiable) {
            if (editUser !== undefined && editUser.roleNames.length > 0) {
                setCheckedValues(editUser.roleNames);
                form.setFieldsValue({ roleNames: editUser.roleNames });
            } else {
                setCheckedValues([]);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editUser, visiable]);

    useEffect(() => {
        if (!roles) return;
        let listROLES = roles;
        listROLES = listROLES.sort((a: any, b: any) => {
            var textA = a.displayName.toUpperCase();
            var textB = b.displayName.toUpperCase();
            return textA < textB ? -1 : textA > textB ? 1 : 0;
        });
        setLISTROLES(listROLES);
    }, [roles]);

    useEffect(() => {
        if (!visiable) return;
        (async () => {
            setIsLoading(true);
            try {
                await userStore.getRoles()
            } catch (error) {
                console.error("Không tìm thấy danh sách roles");
            } finally {
                setIsLoading(false)
            }
        })()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visiable]);

    useEffect(() => {
        if (!userId) return
        (async () => {
            setIsLoading(true);
            try {
                await userStore.get({ id: userId })
            } catch (error) {
                console.error("Không tìm thấy thông tin quyền của người dùng");
            } finally {
                setIsLoading(false)
            }
        })()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userId])

    return (
        <>
            <Modal title="Chọn Roles" open={visiable} onCancel={handleCancel} onOk={onDone} width="90%">
                <Spin spinning={isLoading}>
                    <Form form={form}>
                        <Checkbox.Group name="roleNames" onChange={handleChangeCheckBox} value={checkedValues}>
                            <Row>
                                {LISTROLES.map((items, index) => {
                                    return (
                                        <Col key={index} span={8}>
                                            <Checkbox key={items.normalizedName} value={items.normalizedName}>
                                                {items.displayName}
                                            </Checkbox>
                                        </Col>
                                    );
                                })}
                            </Row>
                        </Checkbox.Group>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});
export default DialogListRoles;
