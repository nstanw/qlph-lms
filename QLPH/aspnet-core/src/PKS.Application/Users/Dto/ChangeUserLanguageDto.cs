using System.ComponentModel.DataAnnotations;

namespace PKS.Users.Dto;

public class ChangeUserLanguageDto
{
    [Required]
    public string LanguageName { get; set; }
}