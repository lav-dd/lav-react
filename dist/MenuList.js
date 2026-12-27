"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { MenuListContext } from "./internal/menu-list.js";
/** 中に MenuListItem を並べる */
export function MenuList({ heading, headingLevel = 3, variant = "standard", size = "regular", className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx("dads-menu-list", className), children: [heading && (_jsx(Heading, { className: "dads-menu-list__title", "data-size": size, children: _jsx("span", { className: "dads-menu-list__label", children: heading }) })), _jsx("ul", { className: "dads-menu-list__list", children: _jsx(MenuListContext, { value: { variant, size, depth: 0 }, children: children }) })] }));
}
