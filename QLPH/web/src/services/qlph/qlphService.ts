import http from "../httpService";

// Interfaces DTO cho QLPH
export interface PhuHuynhDto {
    phuHuynhId: number;
    hoTen: string;
    soDienThoai: string;
    email: string;
    diaChi: string;
    userId?: number;
}

export interface HocSinhDto {
    hocSinhId: number;
    hoTen: string;
    ngaySinh: string;
    gioiTinh: string;
    lop: string;
    truong: string;
}

export interface ThoiKhoaBieuDto {
    thoiKhoaBieuId: number;
    hocSinhId: number;
    thu: number; // 2 -> 6
    tiet: number;
    monHocTiengNga: string;
    monHocTiengViet: string;
    giaoVien: string;
    phongHoc: string;
    thoiGianBatDau: string;
    thoiGianKetThuc: string;
    ghiChu: string;
}

export interface BaiTapTruongDto {
    baiTapTruongId: number;
    hocSinhId: number;
    monHoc: string;
    noiDungGoc: string;
    noiDungDich: string;
    hanNop: string;
    trangThai: number; // 0: Chưa xong, 1: Đang làm, 2: Đã xong
    fileDinhKem: string;
}

export interface DiemSoDto {
    diemSoId: number;
    hocSinhId: number;
    monHoc: string;
    diem: number;
    xuHuong: number; // 0: Giảm, 1: Ổn định, 2: Tăng
    nhanXet: string;
    ngayNhap: string;
}

export interface VideoDto {
    videoId: number;
    hocSinhId: number;
    tieuDe: string;
    moTa: string;
    videoUrl: string;
    thoiLuong: string;
    ngayHoc: string;
}

export interface BaiTapDayThemDto {
    baiTapDayThemId: number;
    hocSinhId: number;
    tieuDe: string;
    noiDung: string;
    hanNop: string;
    trangThai: number; // 0: Chưa nộp, 1: Đã nộp, 2: Đã chữa, 3: Cần làm lại
    fileGiaoBai: string;
    fileNopBai: string;
    nhanXetGiaoVien: string;
    diemSo?: number;
}

export interface DinhHuongDto {
    dinhHuongId: number;
    hocSinhId: number;
    thang: string; // yyyy-MM
    mucTieuThang: string;
    diemYeu: string;
    chienLuoc: string;
    tuan1: string;
    tuan2: string;
    tuan3: string;
    tuan4: string;
}

export interface DanhGiaDto {
    danhGiaId: number;
    hocSinhId: number;
    thang: string; // yyyy-MM
    kienThuc: number; // %
    kyNangLamBai: number; // %
    tuHoc: number; // %
    tapTrung: number; // %
    nhanXetGiaoVien: string;
    deXuatThangSau: string;
}

export interface DashboardSummaryDto {
    thoiKhoaBieuHomNay: number;
    baiTapCanNop: number;
    kiemTraSapToi: number;
    diemTrungBinhMoi?: number;
    coCanhBaoDiemGiam: boolean;
    thongBaoNhacLich: string[];
}

class QlphService {
    public async getPhuHuynhInfo(): Promise<PhuHuynhDto> {
        const result = await http.get("api/services/app/QLPH/GetPhuHuynhInfo");
        return result.data.result;
    }

    public async getHocSinhsOfPhuHuynh(): Promise<HocSinhDto[]> {
        const result = await http.get("api/services/app/QLPH/GetHocSinhsOfPhuHuynh");
        return result.data.result;
    }

    public async getDashboardSummary(hocSinhId: number): Promise<DashboardSummaryDto> {
        const result = await http.get("api/services/app/QLPH/GetDashboardSummary", { params: { hocSinhId } });
        return result.data.result;
    }

    public async getThoiKhoaBieu(hocSinhId: number): Promise<ThoiKhoaBieuDto[]> {
        const result = await http.get("api/services/app/QLPH/GetThoiKhoaBieu", { params: { hocSinhId } });
        return result.data.result;
    }

    public async getBaiTapTruongs(hocSinhId: number, trangThai?: number): Promise<BaiTapTruongDto[]> {
        const result = await http.get("api/services/app/QLPH/GetBaiTapTruongs", {
            params: { hocSinhId, trangThai }
        });
        return result.data.result;
    }

    public async updateTrangThaiBaiTapTruong(id: number, trangThai: number, filePath?: string): Promise<void> {
        await http.put("api/services/app/QLPH/UpdateTrangThaiBaiTapTruong", { id, trangThai, filePath });
    }

    public async getDiemSos(hocSinhId: number): Promise<DiemSoDto[]> {
        const result = await http.get("api/services/app/QLPH/GetDiemSos", { params: { hocSinhId } });
        return result.data.result;
    }

    public async getVideos(hocSinhId: number): Promise<VideoDto[]> {
        const result = await http.get("api/services/app/QLPH/GetVideos", { params: { hocSinhId } });
        return result.data.result;
    }

    public async getBaiTapDayThems(hocSinhId: number): Promise<BaiTapDayThemDto[]> {
        const result = await http.get("api/services/app/QLPH/GetBaiTapDayThems", { params: { hocSinhId } });
        return result.data.result;
    }

    public async nopBaiTapDayThem(id: number, filePath: string): Promise<void> {
        await http.post("api/services/app/QLPH/NopBaiTapDayThem", { id, filePath });
    }

    public async getDinhHuongCaNhan(hocSinhId: number, thang: string): Promise<DinhHuongDto> {
        const result = await http.get("api/services/app/QLPH/GetDinhHuongCaNhan", { params: { hocSinhId, thang } });
        return result.data.result;
    }

    public async getDanhGiaPhatTrien(hocSinhId: number, thang: string): Promise<DanhGiaDto> {
        const result = await http.get("api/services/app/QLPH/GetDanhGiaPhatTrien", { params: { hocSinhId, thang } });
        return result.data.result;
    }
}

export default new QlphService();
