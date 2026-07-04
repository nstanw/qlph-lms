import { Select, Spin } from "antd";
import { LabeledValue } from "antd/lib/select";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { IFilterDto } from "../../../models/IFilterDto";
import { ViewViTriLamViec } from "../../../services/viTriLamViecs/dtos/ViewViTriLamViec";
import viTriLamViecService from "../../../services/viTriLamViecs/viTriLamViecService";
import useDebounce from "../../../utils/useDebounce";
const { Option } = Select;

interface IOnChageProps {
    value: LabeledValue;
    object?: ViewViTriLamViec;
}

interface IViTriLamViecSelectProps {
    value?: LabeledValue;
    onChange?: (props: IOnChageProps) => void;
    defaultValue?: LabeledValue;
    style?: React.CSSProperties;
    filters?: IFilterDto[];
}

const ViTriLamViecSelect = observer(({ value, onChange, defaultValue, style, filters }: IViTriLamViecSelectProps) => {
    const [fetching, setFetching] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 1000);
    const [viTriLamViec, setViTriLamViec] = useState<ViewViTriLamViec[]>([]);
    const [selected, setSelected] = useState<string | number | LabeledValue>();

    const triggerChange = useCallback(
        (changedValue, object?: ViewViTriLamViec) => {
            if (onChange) {
                onChange({ value: changedValue, object });
            }
        },
        [onChange],
    );

    const onSearch = useCallback((value) => {
        setSearchTerm(value);
    }, []);

    useEffect(() => {
        (async () => {
            if (debouncedSearchTerm) {
                // Set isSearching state
                setViTriLamViec([]);
                setFetching(true);
                // Fire off our API call
                const items = await viTriLamViecService.getAll({ q: debouncedSearchTerm, filter: filters ? JSON.stringify(filters) : undefined });
                // Set back to false since request finished
                // Set results state
                if (items) {
                    setViTriLamViec(items.items);
                }
                setFetching(false);
            } else {
                const items = await viTriLamViecService.getAll({ filter: filters ? JSON.stringify(filters) : undefined });
                if (items) {
                    setViTriLamViec(items.items);
                }
            }
            setFetching(false);
        })();
    }, [debouncedSearchTerm, filters]);

    return (
        <Select
            showSearch
            style={style}
            labelInValue
            allowClear={true}
            notFoundContent={
                fetching ? <Spin size="small" /> : <div style={{ display: "flex", flexWrap: "nowrap", padding: 8 }}>Không tìm thấy nhân viên</div>
            }
            onSearch={(value) => onSearch(value)}
            value={selected || value}
            filterOption={false}
            onChange={(selection) => {
                setSelected(selection);
                const selectedItem = viTriLamViec.find((item) => item.maViTriLamViec === (selection as LabeledValue)?.value);
                triggerChange(selection, selectedItem);
            }}
            defaultValue={defaultValue}
        >
            {viTriLamViec.map((item) => (
                <Option value={item.maViTriLamViec} key={item.maViTriLamViec}>
                    {item.tenViTriLamViec}
                </Option>
            ))}
        </Select>
    );
});

export default ViTriLamViecSelect;
