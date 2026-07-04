using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PKS.Migrations
{
    /// <inheritdoc />
    public partial class Add_NhacHen_Fields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "GhiChuNhacHen",
                schema: "bsh",
                table: "LichHens",
                type: "character varying(500)",
                maxLength: 500,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "TTNH",
                schema: "bsh",
                table: "LichHens",
                type: "character varying(10)",
                maxLength: 10,
                nullable: true);

         
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
           
        }
    }
}
