import { Avatar } from "antd";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import { usePermissionChecker } from "../../hooks/usePermissionChecker";
import Logo from "../../images/logo.png";
import HalfArrowDownIcon from "../icons/HalfArrowDownIcon";
import MenuIcon from "../icons/MenuIcon";
import { appRouters } from "../Router/router.config";
import "./index.less";
import ListMenu from "./ListMenu";

export interface MenuItemType {
    label: string;
    url?: string;
    permission?: string;
    icon?: string;
    items?: MenuItemType[];
}

const Menu = () => {
    const [isMobile] = useWindowResizeMobile(768);
    const navigate = useNavigate();
    const { hasPermission } = usePermissionChecker();
    const [menuSelected, setMenuSelected] = useState<{
        label: string;
        items: {
            label: string;
            items: MenuItemType[];
        }[];
    }>();
    const [subgroupSelected, setSubgroupSelected] = useState<string | null | undefined>();
    const [visibleMenu, setVisibleMenu] = useState<boolean>(false);
    const groupPanelRef = useRef<HTMLDivElement | null>(null);
    const mobileMenuPanelRef = useRef<HTMLDivElement | null>(null);

    const handleClickScreen = useCallback(
        (item: MenuItemType) => {
            if (!item.items) {
                setMenuSelected(undefined);
                item.url && navigate(item.url);
            } else {
                if (item.items.length !== 0) {
                    if (item.label === subgroupSelected) setSubgroupSelected(undefined);
                    else {
                        setSubgroupSelected(item.label);
                    }
                }
            }
        },
        [navigate, subgroupSelected],
    );

    const handleClickScreenFromSubgroup = useCallback(
        (item: MenuItemType) => {
            setSubgroupSelected(undefined);
            setMenuSelected(undefined);
            item.url && navigate(item.url);
        },
        [navigate],
    );

    const generateMegaMenuItems = useCallback(() => {
        const menuByMenu: { [key: string]: { [key: string]: MenuItemType[] } } = {};

        appRouters.forEach((route) => {
            if (!route.showInMenu) return;
            if (route.permission && !hasPermission(route.permission)) return;

            const menu = route.menu || "Chưa xác định menu";
            const group = route.group || "Chưa xác định nhóm";
            const subgroup = route.subGroup || "";

            if (!menuByMenu[menu]) {
                menuByMenu[menu] = {};
            }
            if (!menuByMenu[menu][group]) {
                menuByMenu[menu][group] = [];
            }

            const menuItem: MenuItemType = {
                label: route.title,
                url: route.path,
                permission: route.permission,
                icon: route.icon,
            };

            if (subgroup) {
                let subGroupItem = menuByMenu[menu][group].find((item) => item.label === subgroup);
                if (!subGroupItem) {
                    subGroupItem = { label: subgroup, items: [] };
                    menuByMenu[menu][group].push({
                        ...subGroupItem,
                    });
                }
                subGroupItem.items!.push({ ...menuItem });
            } else {
                menuByMenu[menu][group].push(menuItem);
            }
        });

        return Object.entries(menuByMenu).map(([menu, groups]) => ({
            label: menu,
            items: Object.entries(groups).map(([group, items]) => ({
                label: group,
                items: items,
            })),
        }));
    }, [hasPermission]);

    const menus = useMemo(() => generateMegaMenuItems(), [generateMegaMenuItems]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuSelected && menuSelected.items.length !== 0 && !!groupPanelRef.current && !groupPanelRef.current.contains(event.target as Node)) {
                setMenuSelected(undefined);
                setSubgroupSelected(undefined);
            }

            if (visibleMenu && !!mobileMenuPanelRef.current && !mobileMenuPanelRef.current.contains(event.target as Node)) {
                setVisibleMenu(false);
                setSubgroupSelected(undefined);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuSelected, visibleMenu]);

    return (
        <>
            <div className="mymenu-header">
                <Avatar
                    shape="square"
                    style={{ height: 44, width: 62, marginLeft: "2%", cursor: "pointer" }}
                    src={Logo}
                    onClick={() => navigate("/")}
                />
                {!isMobile ? (
                    <div className="mymenu-listmenu">
                        {menus.map((menu, index) => (
                            <div
                                key={`mymenu-listmenu-item${index}`}
                                className="mymenu-listmenu-item"
                                style={{ color: `${menu.label === menuSelected?.label ? "#ffffff" : "#ffffffb3"}` }}
                                onClick={() => setMenuSelected(menu)}
                            >
                                {menu.label}
                                <HalfArrowDownIcon
                                    style={{ fill: `${menu.label === menuSelected?.label ? "#ffffff" : "#ffffffb3"}`, marginTop: "10px" }}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div ref={mobileMenuPanelRef}>
                        <div className="mymenu-menu-icon" onClick={() => setVisibleMenu(!visibleMenu)}>
                            <MenuIcon style={{ fill: "#ffffffb3" }} />
                        </div>
                        {visibleMenu && <ListMenu menus={menus} menuSelected={menuSelected} onMenuSelected={(item) => setMenuSelected(item)} />}
                    </div>
                )}
            </div>
            {menuSelected && menuSelected.items.length !== 0 && (
                <>
                    <div ref={groupPanelRef} className="mymenu-panel">
                        <div className="mymenu-panel-grid">
                            {menuSelected.items.map((group, index) => (
                                <div key={`mymenu-grid-data${index}`} className="mymenu-grid-data">
                                    <div className="mymenu-group-label">{group.label}</div>
                                    <div className="mymenu-group-items">
                                        {group.items.map((item, idx) => (
                                            <div key={`mymenu-groupitem-data${idx}`} className="mymenu-groupitem-data">
                                                <div className="mymenu-groupitem-label" onClick={() => handleClickScreen(item)}>
                                                    <div className="mymenu-groupitem-label-text">{item.label}</div>
                                                    {item.items && item.items.length !== 0 && (
                                                        <div
                                                            style={{
                                                                transform: `${subgroupSelected === item.label ? "rotate(180deg)" : "rotate(0deg)"}`,
                                                                transition: "transform 0.3s ease-in-out",
                                                            }}
                                                        >
                                                            <HalfArrowDownIcon style={{ fill: "#000000", marginTop: "24px" }} />
                                                        </div>
                                                    )}
                                                </div>
                                                {item.items && item.items.length !== 0 && item.label === subgroupSelected && (
                                                    <div className="mymenu-subgroup-panel">
                                                        {item.items.map((item, ix) => (
                                                            <div
                                                                key={`mymenu-subgroup-items${ix}`}
                                                                className="mymenu-subgroup-items"
                                                                onClick={() => handleClickScreenFromSubgroup(item)}
                                                            >
                                                                {item.label}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default Menu;
