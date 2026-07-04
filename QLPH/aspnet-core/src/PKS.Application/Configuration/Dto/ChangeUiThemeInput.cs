using System.ComponentModel.DataAnnotations;

namespace PKS.Configuration.Dto;

public class ChangeUiThemeInput
{
    [Required]
    [StringLength(32)]
    public string Theme { get; set; }
}
