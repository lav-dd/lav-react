"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function MenuListBoxItem({ label, onClick, icon, tailIcon }) {
    return (_jsx("li", { role: "presentation", children: _jsxs("button", { className: "dads-menu-list__item", type: "button", "data-type": "box", "data-size": "regular", role: "menuitem", "data-js-menu-item": true, onClick: () => onClick?.(), children: [icon, _jsxs("span", { className: "dads-menu-list__label", children: [label, tailIcon] })] }) }));
}
