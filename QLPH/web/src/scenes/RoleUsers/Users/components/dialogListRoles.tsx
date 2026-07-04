import { Checkbox, Col, Form, Modal, Row } from "antd";
import { observer } from "mobx-react";
import React from "react";
import { useStore } from "../../../../helpers/use-store";
import { GetRoles } from "../../../../services/user/dto/getRolesOuput";

const DialogListRoles = observer(({ visiable, onCancel, onChange, onOk }) => {
    const [form] = Form.useForm();
    const { userStore } = useStore();
    const { editUser, roles } = userStore;
    const [checkedValues, setCheckedValues] = React.useState<string[]>([]);
    const [LISTROLES, setLISTROLES] = React.useState<GetRoles[]>([]);

    React.useEffect(() => {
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

    React.useEffect(() => {
        let listROLES = roles;
        listROLES = listROLES.sort((a: any, b: any) => {
            var textA = a.displayName.toUpperCase();
            var textB = b.displayName.toUpperCase();
            return textA < textB ? -1 : textA > textB ? 1 : 0;
        });
        setLISTROLES(listROLES);
    }, [roles, visiable]);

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
        editUser.roleNames = checkedValues;
        onChange(checkedValues);
        if (onOk) {
            onOk();
        }
    };
    return (
        <>
            <Modal title="Chọn Roles" open={visiable} onCancel={handleCancel} onOk={onDone} width="90%">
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
            </Modal>
        </>
    );
});
export default DialogListRoles;
