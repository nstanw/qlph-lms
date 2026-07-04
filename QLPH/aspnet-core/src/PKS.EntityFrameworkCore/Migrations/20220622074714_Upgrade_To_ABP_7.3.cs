using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PKS.Migrations;

public partial class Upgrade_To_ABP_73 : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "TargetNotifiers",
            table: "AbpUserNotifications",
            type: "text",
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "TargetNotifiers",
            table: "AbpNotifications",
            type: "text",
            nullable: true);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "TargetNotifiers",
            table: "AbpUserNotifications");

        migrationBuilder.DropColumn(
            name: "TargetNotifiers",
            table: "AbpNotifications");
    }
}
