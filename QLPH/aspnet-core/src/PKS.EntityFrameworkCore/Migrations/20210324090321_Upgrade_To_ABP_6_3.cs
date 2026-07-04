using Microsoft.EntityFrameworkCore.Migrations;

namespace PKS.Migrations;

public partial class Upgrade_To_ABP_6_3 : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterColumn<string>(
            name: "PropertyName",
            table: "AbpDynamicProperties",
            type: "character varying(256)",
            maxLength: 256,
            nullable: true,
            oldClrType: typeof(string),
            oldType: "character varying(450)",
            oldNullable: true);

        migrationBuilder.AlterColumn<string>(
            name: "EntityFullName",
            table: "AbpDynamicEntityProperties",
            type: "character varying(256)",
            maxLength: 256,
            nullable: true,
            oldClrType: typeof(string),
            oldType: "character varying(450)",
            oldNullable: true);

        migrationBuilder.AddColumn<string>(
            name: "ExceptionMessage",
            table: "AbpAuditLogs",
            type: "character varying(1024)",
            maxLength: 1024,
            nullable: true);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "ExceptionMessage",
            table: "AbpAuditLogs");

        migrationBuilder.AlterColumn<string>(
            name: "PropertyName",
            table: "AbpDynamicProperties",
            type: "character varying(450)",
            nullable: true,
            oldClrType: typeof(string),
            oldType: "character varying(256)",
            oldMaxLength: 256,
            oldNullable: true);

        migrationBuilder.AlterColumn<string>(
            name: "EntityFullName",
            table: "AbpDynamicEntityProperties",
            type: "character varying(450)",
            nullable: true,
            oldClrType: typeof(string),
            oldType: "character varying(256)",
            oldMaxLength: 256,
            oldNullable: true);
    }
}
