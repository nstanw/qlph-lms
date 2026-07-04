export const checkIsLoaiVatTuDH = (obj: any, hangMucPhieuVatTu?: string): boolean => {
    if (!obj) {
        return false;
    }

    // Điều kiện 1: Phải là danh mục đồng hồ (DH)
    const isDanhMucDH = obj.maDanhMucVatTu === "DH";

    if (hangMucPhieuVatTu === "MangCap4") {
        return false;
    }
    // Với bản giao khoán thường: Tất cả đồng hồ (kể cả DN15) đều cần nghiệm thu
    return isDanhMucDH;
};