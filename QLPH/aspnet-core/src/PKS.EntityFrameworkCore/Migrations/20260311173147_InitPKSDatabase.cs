using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace PKS.Migrations
{
    /// <inheritdoc />
    public partial class InitPKSDatabase : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "bsh");

            migrationBuilder.CreateTable(
                name: "DichVus",
                schema: "bsh",
                columns: table => new
                {
                    DichVuId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    TenDichVu = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    NhomDichVu = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    DonGia = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TrangThai = table.Column<bool>(type: "boolean", nullable: false),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DichVus", x => x.DichVuId);
                });

            migrationBuilder.CreateTable(
                name: "KhachHangs",
                schema: "bsh",
                columns: table => new
                {
                    KhachHangId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    HoTen = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    SoDienThoai = table.Column<string>(type: "character varying(15)", maxLength: 15, nullable: false),
                    NgaySinh = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    GioiTinh = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    DiaChi = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KhachHangs", x => x.KhachHangId);
                });







            migrationBuilder.CreateTable(
                name: "LichHens",
                schema: "bsh",
                columns: table => new
                {
                    LichHenId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    KhachHangId = table.Column<int>(type: "int", nullable: false),
                    NgayHen = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    GioHen = table.Column<TimeSpan>(type: "time", nullable: false),
                    LyDoKham = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    TTPL = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    TTLT = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    TTBS = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    TTTT = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    GhiChu = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LichHens", x => x.LichHenId);
                    table.ForeignKey(
                        name: "FK_LichHens_KhachHangs_KhachHangId",
                        column: x => x.KhachHangId,
                        principalSchema: "bsh",
                        principalTable: "KhachHangs",
                        principalColumn: "KhachHangId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ChiSoSinhHieus",
                schema: "bsh",
                columns: table => new
                {
                    ChiSoId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    LichHenId = table.Column<int>(type: "int", nullable: false),
                    HuyetApTamThu = table.Column<int>(type: "int", nullable: true),
                    HuyetApTamTruong = table.Column<int>(type: "int", nullable: true),
                    CanNang = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    ChieuCao = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    NhietDo = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    NhipTim = table.Column<int>(type: "int", nullable: true),
                    NgayKinhCuoi = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    GhiChu = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ChiSoSinhHieus", x => x.ChiSoId);
                    table.ForeignKey(
                        name: "FK_ChiSoSinhHieus_LichHens_LichHenId",
                        column: x => x.LichHenId,
                        principalSchema: "bsh",
                        principalTable: "LichHens",
                        principalColumn: "LichHenId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PhieuKhams",
                schema: "bsh",
                columns: table => new
                {
                    PhieuKhamId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    LichHenId = table.Column<int>(type: "int", nullable: false),
                    ChanDoan = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    TrieuChung = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    LoiDanDo = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    NgayTaiKham = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PhieuKhams", x => x.PhieuKhamId);
                    table.ForeignKey(
                        name: "FK_PhieuKhams_LichHens_LichHenId",
                        column: x => x.LichHenId,
                        principalSchema: "bsh",
                        principalTable: "LichHens",
                        principalColumn: "LichHenId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ThanhToans",
                schema: "bsh",
                columns: table => new
                {
                    ThanhToanId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    LichHenId = table.Column<int>(type: "int", nullable: false),
                    TongTien = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    TrangThai = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    NgayThanhToan = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    GhiChu = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ThanhToans", x => x.ThanhToanId);
                    table.ForeignKey(
                        name: "FK_ThanhToans_LichHens_LichHenId",
                        column: x => x.LichHenId,
                        principalSchema: "bsh",
                        principalTable: "LichHens",
                        principalColumn: "LichHenId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PhieuKhamDichVus",
                schema: "bsh",
                columns: table => new
                {
                    PhieuKhamDichVuId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    PhieuKhamId = table.Column<int>(type: "int", nullable: false),
                    DichVuId = table.Column<int>(type: "int", nullable: false),
                    SoLuong = table.Column<int>(type: "int", nullable: false),
                    DonGiaTaiThoiDiem = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    GhiChu = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorUserId = table.Column<long>(type: "bigint", nullable: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierUserId = table.Column<long>(type: "bigint", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false),
                    DeleterUserId = table.Column<long>(type: "bigint", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PhieuKhamDichVus", x => x.PhieuKhamDichVuId);
                    table.ForeignKey(
                        name: "FK_PhieuKhamDichVus_DichVus_DichVuId",
                        column: x => x.DichVuId,
                        principalSchema: "bsh",
                        principalTable: "DichVus",
                        principalColumn: "DichVuId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PhieuKhamDichVus_PhieuKhams_PhieuKhamId",
                        column: x => x.PhieuKhamId,
                        principalSchema: "bsh",
                        principalTable: "PhieuKhams",
                        principalColumn: "PhieuKhamId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ChiSoSinhHieus_LichHenId",
                schema: "bsh",
                table: "ChiSoSinhHieus",
                column: "LichHenId");

            migrationBuilder.CreateIndex(
                name: "IX_LichHens_KhachHangId",
                schema: "bsh",
                table: "LichHens",
                column: "KhachHangId");

            migrationBuilder.CreateIndex(
                name: "IX_PhieuKhamDichVus_DichVuId",
                schema: "bsh",
                table: "PhieuKhamDichVus",
                column: "DichVuId");

            migrationBuilder.CreateIndex(
                name: "IX_PhieuKhamDichVus_PhieuKhamId",
                schema: "bsh",
                table: "PhieuKhamDichVus",
                column: "PhieuKhamId");

            migrationBuilder.CreateIndex(
                name: "IX_PhieuKhams_LichHenId",
                schema: "bsh",
                table: "PhieuKhams",
                column: "LichHenId");

            migrationBuilder.CreateIndex(
                name: "IX_ThanhToans_LichHenId",
                schema: "bsh",
                table: "ThanhToans",
                column: "LichHenId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ChiSoSinhHieus",
                schema: "bsh");


            migrationBuilder.DropTable(
                name: "PhieuKhamDichVus",
                schema: "bsh");

            migrationBuilder.DropTable(
                name: "ThanhToans",
                schema: "bsh");






            migrationBuilder.DropTable(
                name: "DichVus",
                schema: "bsh");

            migrationBuilder.DropTable(
                name: "PhieuKhams",
                schema: "bsh");

            migrationBuilder.DropTable(
                name: "LichHens",
                schema: "bsh");

            migrationBuilder.DropTable(
                name: "KhachHangs",
                schema: "bsh");
        }
    }
}
