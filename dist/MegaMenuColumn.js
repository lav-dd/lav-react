import { jsx as _jsx } from "react/jsx-runtime";
import { MenuList } from "./MenuList.js";
export function MegaMenuColumn(props) {
    return (_jsx("div", { className: "dads-mega-menu__menu", children: _jsx(MenuList, { ...props }) }));
}
