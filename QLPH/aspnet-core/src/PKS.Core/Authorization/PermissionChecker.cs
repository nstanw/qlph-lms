using Abp.Authorization;
using PKS.Authorization.Roles;
using PKS.Authorization.Users;

namespace PKS.Authorization;

public class PermissionChecker : PermissionChecker<Role, User>
{
    public PermissionChecker(UserManager userManager)
        : base(userManager)
    {
    }
}
