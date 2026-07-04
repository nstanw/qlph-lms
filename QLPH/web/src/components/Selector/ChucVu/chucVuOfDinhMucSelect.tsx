import React, { useEffect, useState } from "react";
import { Select, Spin } from "antd";
import { observer } from "mobx-react";
import { LabeledValue } from "antd/lib/select";
import useDebounce from "../../../utils/useDebounce";
import userService from "../../../services/user/userService";
import { ViewNhanVienChucVu } from "../../../services/user/dto/ViewNhanVienChucVu";
const { Option } = Select;

interface ISelectInputProps {
    value?: LabeledValue;
    onChange?: (value: LabeledValue, object: ViewNhanVienChucVu) => void;
    defaultValue?: LabeledValue;
    style?: React.CSSProperties;
    maPhongBan: string;
}

const ChucVuOfDinhMucSelect: React.FC<ISelectInputProps> = observer(({ value = undefined, onChange, defaultValue, style, maPhongBan }) => {
    const [fetching, setFetching] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 1000);
    const [chucVus, setChucVus] = useState<ViewNhanVienChucVu[]>([]);
    const [selected, setSelected] = useState<string | number | LabeledValue>();

    useEffect(() => {
        (async function run() {
            const filter = [{ property: "maphongban", operator: "eq", value: maPhongBan }];
            if (debouncedSearchTerm) {
                // Set isSearching state
                setChucVus([]);
                setFetching(true);
                // Fire off our API call
                var items = await userService.getChucVuSelect({ limit: 200, filter: JSON.stringify(filter), q: debouncedSearchTerm });
                // Set back to false since request finished
                setFetching(false);
                // Set results state
                setChucVus(items.items);
            } else {
                setChucVus((await userService.getChucVuSelect({ limit: 200, filter: JSON.stringify(filter) })).items);
            }
            setFetching(false);
        })();
    }, [debouncedSearchTerm, maPhongBan]);

    const triggerChange = (changedValue) => {
        if (onChange && changedValue?.key) {
            var item = chucVus.filter((d) => d.maChucVu === changedValue.key);
            if (item.length > 0) {
                onChange(changedValue, item[0]);
            }
        }
    };

    const onSearch = (value) => {
        setSearchTerm(value);
    };
    return (
        <>
            <Select
                defaultValue={defaultValue}
                allowClear
                showSearch
                style={style}
                dropdownRender={(menu) => <div>{menu}</div>}
                labelInValue
                notFoundContent={
                    fetching ? <Spin size="small" /> : <div style={{ display: "flex", flexWrap: "nowrap", padding: 8 }}>Không tìm thấy chức vụ</div>
                }
                onSearch={(value) => onSearch(value)}
                value={selected || value}
                filterOption={false}
                onChange={(selection, _object) => {
                    setSelected(selection);
                    triggerChange(selection);
                }}
            >
                {chucVus.map((d) => (
                    <Option value={d.maChucVu} key={d.maChucVu}>
                        {d.tenChucVu}
                    </Option>
                ))}
            </Select>
        </>
    );
});
export default ChucVuOfDinhMucSelect;
