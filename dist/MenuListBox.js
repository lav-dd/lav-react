"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { MenuOpener } from "./internal/MenuOpener.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
const load = elementScripts(() => Promise.all([
    import("lav-css/components/menu-list-box.js"),
    import("lav-css/components/menu-list-box-motion.js"),
]));
export function MenuListBox({ label, size = "md", appearance = "outlined", textWeight = "normal", icon, className, children, ...rest }) {
    useScripts(load);
    const uid = useId();
    return (_jsxs("dads-menu-list-box", { ...rest, className: cx("dads-menu-list-box", className), children: [_jsx(MenuOpener, { label, size, appearance, textWeight, icon, id: `${uid}-opener`, "aria-controls": `${uid}-menu`, "aria-haspopup": "menu" }), _jsx("div", { className: "dads-menu-list-box__popup", "data-js-popup": true, hidden: true, children: _jsx("div", { className: "dads-menu-list", children: _jsx("ul", { id: `${uid}-menu`, className: "dads-menu-list__list", "data-js-menu": true, role: "menu", "aria-labelledby": `${uid}-opener`, children: children }) }) })] }));
}
