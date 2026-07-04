export const convertStringToNumber = (value: string) => {
    return value.toString().length === 0 ? "" : Number(value);
};

export const formatCommaNumber = (value: string | number) => {
    const number = value.toString().replace(/\D/g, "").replace(/,/g, "");

    if (number === ".") return "";

    if (number.split(".").length > 1) {
        return (
            convertStringToNumber(number.split(".")[0])
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
            "." +
            number.split(".")[1]
        );
    } else {
        return convertStringToNumber(number.split(".")[0])
            .toString()
            .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
};

// Hàm parse input thành số (loại bỏ dấu phẩy)
export const parseNumber = (value: string): number => {
    const raw = value.replace(/,/g, "");
    const num = Number(raw);
    return isNaN(num) ? 0 : num;
};
