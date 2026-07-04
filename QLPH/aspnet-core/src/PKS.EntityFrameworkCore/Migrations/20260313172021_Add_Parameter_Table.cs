using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PKS.Migrations
{
    /// <inheritdoc />
    public partial class Add_Parameter_Table : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "pks");

            migrationBuilder.CreateTable(
                name: "SYS_Parameters",
                schema: "pks",
                columns: table => new
                {
                    ParameterID = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    ParameterName = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: false),
                    ParameterContent = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SYS_Parameters", x => x.ParameterID);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "SYS_Parameters",
                schema: "pks");
        }
    }
}
