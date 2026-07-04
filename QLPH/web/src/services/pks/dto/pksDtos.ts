export interface KhachHangDto {
    khachHangId: number;
    hoTen: string;
    soDienThoai: string;
    ngaySinh?: string;
    gioiTinh?: string;
    diaChi?: string;
}

export interface CreateKhachHangInput {
    hoTen: string;
    soDienThoai: string;
    ngaySinh?: string;
    gioiTinh?: string;
    diaChi?: string;
}

export interface LichHenDto {
    lichHenId: number;
    khachHangId: number;
    khachHang?: KhachHangDto;
    ngayHen: string;
    gioHen: string;
    lyDoKham?: string;
    ttpl?: string;
    ttlt?: string;
    ttbs?: string;
    tttt?: string;
    ghiChu?: string;
}

export interface CreateLichHenInput {
    khachHangId: number;
    ngayHen: string;
    gioHen: string;
    lyDoKham?: string;
}

export interface DichVuDto {
    dichVuId: number;
    tenDichVu: string;
    nhomDichVu?: string;
    donGia: number;
    trangThai: boolean;
}

export interface CreateDichVuInput {
    tenDichVu: string;
    nhomDichVu?: string;
    donGia: number;
}

export interface ChiSoSinhHieuDto {
    chiSoId: number;
    lichHenId: number;
    huyetApTamThu?: number;
    huyetApTamTruong?: number;
    canNang?: number;
    chieuCao?: number;
    nhietDo?: number;
    nhipTim?: number;
    ngayKinhCuoi?: string;
    ghiChu?: string;
}

export interface CreateChiSoSinhHieuInput {
    lichHenId: number;
    huyetApTamThu?: number;
    huyetApTamTruong?: number;
    canNang?: number;
    chieuCao?: number;
    nhietDo?: number;
    nhipTim?: number;
    ngayKinhCuoi?: string;
    ghiChu?: string;
}

export interface PhieuKhamDto {
    phieuKhamId: number;
    lichHenId: number;
    chanDoan?: string;
    trieuChung?: string;
    loiDanDo?: string;
    ngayTaiKham?: string;
}

export interface CreatePhieuKhamInput {
    lichHenId: number;
    chanDoan?: string;
    trieuChung?: string;
    loiDanDo?: string;
    ngayTaiKham?: string;
    dichVus: PhieuKhamDichVuInput[];
}

export interface PhieuKhamDichVuInput {
    dichVuId: number;
    soLuong: number;
    donGia: number;
    ghiChu?: string;
}

export interface ThanhToanDto {
    thanhToanId: number;
    lichHenId: number;
    tongTien?: number;
    trangThai: string;
    ngayThanhToan?: string;
}

// View DTOs
export interface ViewLichHenTrongNgayDto {
    lichHenId: number;
    ngayHen: string;
    gioHen: string;
    lyDoKham?: string;
    ttpl: string;
    ttlt: string;
    ttbs: string;
    tttt: string;
    ghiChu?: string;
    khachHangId: number;
    hoTen: string;
    soDienThoai: string;
    ngaySinh?: string;
    gioiTinh: string;
    tuoi?: number;
    soLanKhamTruoc: number;
    trangThaiLabel: string;
    buocHienTai: number;
}

export interface ViewHangChoDto {
    lichHenId: number;
    ngayHen: string;
    gioHen: string;
    ttpl: string;
    ttlt: string;
    ttbs: string;
    tttt: string;
    hoTen: string;
    soDienThoai: string;
    tuoi?: number;
    lyDoKham?: string;
    cotHangCho: string;
    thoiGianChoPhut?: number;
}

export interface ViewPhieuKhamDayDuDto {
    phieuKhamId: number;
    lichHenId: number;
    chanDoan?: string;
    trieuChung?: string;
    loiDanDo?: string;
    ngayTaiKham?: string;
    ngayKham?: string;
    ngayHen: string;
    gioHen: string;
    lyDoKham?: string;
    ttbs: string;
    khachHangId: number;
    hoTen: string;
    soDienThoai: string;
    ngaySinh?: string;
    gioiTinh: string;
    tuoi?: number;
    huyetApTamThu?: number;
    huyetApTamTruong?: number;
    canNang?: number;
    chieuCao?: number;
    nhietDo?: number;
    nhipTim?: number;
    ngayKinhCuoi?: string;
    tongTienDichVu: number;
}

export interface ViewThanhToanDto {
    thanhToanId: number;
    lichHenId: number;
    tongTien?: number;
    trangThai: string;
    ngayThanhToan?: string;
    hoTen: string;
    soDienThoai: string;
    ngayHen: string;
    gioHen: string;
    loiDanDo?: string;
    chiTietDichVuJson: string;
}

export interface ViewHoSoBenhNhanDto {
    khachHangId: number;
    hoTen: string;
    soDienThoai: string;
    ngaySinh?: string;
    gioiTinh: string;
    tuoi?: number;
    lichHenId: number;
    ngayHen: string;
    gioHen: string;
    lyDoKham?: string;
    ttpl: string;
    tttt: string;
    phieuKhamId?: number;
    chanDoan?: string;
    loiDanDo?: string;
    ngayTaiKham?: string;
    tongTien: number;
    lanKhamThuN: number;
}
