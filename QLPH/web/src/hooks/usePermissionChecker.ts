export function usePermissionChecker() {
    // Kiểm tra 1 quyền cụ thể
    const hasPermission = (permission: string): boolean => {
        try {
            // Nếu không cần quyền hoặc chuỗi rỗng thì cho phép truy cập
            if (!permission) return true;

            // Lấy thông tin quyền từ localStorage
            const granted = window.localStorage.getItem("grantedPermissions");
            if (!granted) return false;

            // Chuyển đổi từ JSON sang object
            const permissionsObj = JSON.parse(granted);
            // Lấy danh sách các quyền được cho phép
            const grantedPermissions = Object.keys(permissionsObj).filter((key) => permissionsObj[key] === true || permissionsObj[key] === "true");

            return grantedPermissions.includes(permission);
        } catch (error) {
            console.error("Permission check failed:", error);
            return false;
        }
    };

    // Kiểm tra nếu có ít nhất một quyền trong danh sách được cấp
    const hasAnyPermission = (permissions: string[]): boolean => {
        if (!permissions || permissions.length === 0) return true;
        return permissions.some((p) => hasPermission(p));
    };

    return { hasPermission, hasAnyPermission };
}
