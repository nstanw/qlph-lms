using PKS.Debugging;

namespace PKS;

public class PKSConsts
{
    public const string LocalizationSourceName = "PKS";

    public const string ConnectionStringName = "Default";

    public const bool MultiTenancyEnabled = true;


    /// <summary>
    /// Default pass phrase for SimpleStringCipher decrypt/encrypt operations
    /// </summary>
    public static readonly string DefaultPassPhrase =
        DebugHelper.IsDebug ? "gsKxGZ012HLL3MI5" : "2bf9b980378041bc963d729411cbd3b0";
}
