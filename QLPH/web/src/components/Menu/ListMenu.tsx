import { MenuItemType } from ".";
import HalfArrowDownIcon from "../icons/HalfArrowDownIcon";

interface IListMenuProps {
    menus: {
        label: string;
        items: {
            label: string;
            items: MenuItemType[];
        }[];
    }[];
    onMenuSelected: (item: {
        label: string;
        items: {
            label: string;
            items: MenuItemType[];
        }[];
    }) => void;
    menuSelected?: {
        label: string;
        items: {
            label: string;
            items: MenuItemType[];
        }[];
    };
}

const ListMenu = ({ menus, onMenuSelected, menuSelected }: IListMenuProps) => {
    return (
        <div className="mymenu-mobilemenu">
            {menus.map((menu, index) => (
                <div
                    key={`mymenu-mobilemenu-item${index}`}
                    className="mymenu-mobilemenu-item"
                    style={{ color: `${menu.label === menuSelected?.label ? "#ffffff" : "#ffffffb3"}` }}
                    onClick={() => onMenuSelected(menu)}
                >
                    {menu.label}
                    <HalfArrowDownIcon style={{ fill: "#ffffffb3", marginTop: "10px" }} />
                </div>
            ))}
        </div>
    );
};

export default ListMenu;
