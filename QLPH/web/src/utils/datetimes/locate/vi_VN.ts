import viVN from "antd/locale/vi_VN";

export const customLocale = {
    ...viVN,
    DatePicker: {
        ...viVN.DatePicker,
        placeholder: "Chọn thời điểm",
        rangePlaceholder: ["Ngày bắt đầu", "Ngày kết thúc"],
        shortMonths: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
    },
};
