import dayjs from "dayjs";
import "dayjs/locale/vi";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.tz.setDefault("Asia/Ho_Chi_Minh");
dayjs.locale("vi");

/**
 * Convert thời gian về timezone Việt Nam
 * @param date Chuỗi thời gian đầu vào
 * @returns Chuỗi thời gian đã được convert sang timezone VN
 */
export const convertToVNTime = (date: string) => {
    return dayjs(date).tz("Asia/Ho_Chi_Minh").format();
};

/**
 * Convert thời gian từ timezone VN sang UTC để gửi lên server
 * @param date Chuỗi thời gian đầu vào (timezone VN)
 * @returns Chuỗi thời gian UTC để gửi lên server
 */
export const convertToUTC = (date: string) => {
    return dayjs.tz(date, "Asia/Ho_Chi_Minh").utc().format();
};

/**
 * Format thời gian theo định dạng mong muốn
 * @param date Chuỗi thời gian đầu vào
 * @param format Định dạng mong muốn (mặc định: YYYY-MM-DD HH:mm:ss)
 * @returns Chuỗi thời gian đã được format
 */
export const formatDateBE = (date: string, format: string = "YYYY-MM-DD HH:mm:ss") => {
    return dayjs(date).tz("Asia/Ho_Chi_Minh").format(format);
};

export const formatDateFE = (date: string, format: string = "DD-MM-YYYY HH:mm:ss") => {
    return dayjs(date).tz("Asia/Ho_Chi_Minh").format(format);
};
