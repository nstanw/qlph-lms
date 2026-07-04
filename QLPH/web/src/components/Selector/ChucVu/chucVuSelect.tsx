import React, { useEffect, useState } from "react";
import { Select, Spin } from "antd";
import { observer } from "mobx-react";
import { LabeledValue } from "antd/lib/select";
import useDebounce from "../../../utils/useDebounce";
import { ChucVuDto } from "../../../services/user/dto/chucVuDto";
import userService from "../../../services/user/userService";
const { Option } = Select;

interface ISelectInputProps {
    value?: LabeledValue;
    onChange?: (value: LabeledValue, object: ChucVuDto) => void;
    defaultValue?: LabeledValue;
    style?: React.CSSProperties;
}

const ChucVuSelect: React.FC<ISelectInputProps> = observer(({ value = undefined, onChange, defaultValue, style }) => {
    const [fetching, setFetching] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 1000);
    const [chucVus, setChucVus] = useState<ChucVuDto[]>([]);
    const [selected, setSelected] = useState<string | number | LabeledValue>();

    useEffect(() => {
        (async function run() {
            if (debouncedSearchTerm) {
                // Set isSearching state
                setChucVus([]);
                setFetching(true);
                // Fire off our API call
                var items = await userService.getAllChucVu({ limit: 200, q: debouncedSearchTerm });
                // Set back to false since request finished
                setFetching(false);
                // Set results state
                setChucVus(items.items);
            } else {
                setChucVus((await userService.getAllChucVu({ limit: 200 })).items);
            }
            setFetching(false);
        })();
    }, [debouncedSearchTerm]);

    const triggerChange = (changedValue) => {
        if (onChange && changedValue?.key) {
            var item = chucVus.filter((d) => d.machucvu === changedValue.key);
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
                    fetching ? (
                        <Spin size="small" />
                    ) : (
                        <div style={{ display: "flex", flexWrap: "nowrap", padding: 8 }}>Không tìm thấy đơn đăng ký</div>
                    )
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
                    <Option value={d.machucvu} key={d.machucvu}>
                        {d.tenchucvu}
                    </Option>
                ))}
            </Select>
        </>
    );
});
export default ChucVuSelect;
