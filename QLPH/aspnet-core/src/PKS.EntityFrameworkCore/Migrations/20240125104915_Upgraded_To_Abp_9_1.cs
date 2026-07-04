using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PKS.Migrations;

/// <inheritdoc />
public partial class Upgraded_To_Abp_9_1 : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterColumn<string>(
            name: "Discriminator",
            table: "AbpPermissions",
            type: "character varying(21)",
            maxLength: 21,
            nullable: false,
            oldClrType: typeof(string),
            oldType: "text");

        migrationBuilder.AddColumn<string>(
            name: "TargetNotifiers",
            table: "AbpNotificationSubscriptions",
            type: "character varying(1024)",
            maxLength: 1024,
            nullable: true);

        migrationBuilder.AlterColumn<string>(
            name: "Discriminator",
            table: "AbpFeatures",
            type: "character varying(21)",
            maxLength: 21,
            nullable: false,
            oldClrType: typeof(string),
            oldType: "text");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "TargetNotifiers",
            table: "AbpNotificationSubscriptions");

        migrationBuilder.AlterColumn<string>(
            name: "Discriminator",
            table: "AbpPermissions",
            type: "text",
            nullable: false,
            oldClrType: typeof(string),
            oldType: "character varying(21)",
            oldMaxLength: 21);

        migrationBuilder.AlterColumn<string>(
            name: "Discriminator",
            table: "AbpFeatures",
            type: "text",
            nullable: false,
            oldClrType: typeof(string),
            oldType: "character varying(21)",
            oldMaxLength: 21);
    }
}
