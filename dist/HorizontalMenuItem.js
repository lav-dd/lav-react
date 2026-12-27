"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { ChevronIcon } from "./internal/icons.js";
import { isLeaving } from "./internal/links.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import { Anchor } from "./LinkProvider.js";
const load = elementScripts(() => Promise.all([
    import("lav-css/components/mega-menu.js"),
    import("lav-css/components/mega-menu-motion.js"),
]));
/**
 * 中のリンクで移動したら閉じる。
 * ReactのonClickだと、ルーターのリンクが移動を引き受けたあとに届くので、見分けられない
 */
function closeOnLeave(menu) {
    const handle = (event) => {
        if (isLeaving(event))
            menu.hidePopover();
    };
    menu.addEventListener("click", handle);
    return () => menu.removeEventListener("click", handle);
}
function MegaMenu({ id, children }) {
    useScripts(load);
    return (_jsx("dads-mega-menu", { ref: closeOnLeave, id: id, className: "dads-mega-menu", popover: "auto", children: children }));
}
export function HorizontalMenuItem({ label, href, current = false, icon, children, }) {
    const menuId = useId();
    const content = (_jsxs(_Fragment, { children: [icon, _jsx("span", { className: "dads-horizontal-menu__label", children: label })] }));
    return (_jsx("li", { className: "dads-horizontal-menu__item", children: children ? (_jsxs(_Fragment, { children: [_jsxs("button", { className: "dads-horizontal-menu__item-inner", type: "button", popoverTarget: menuId, children: [content, _jsx(ChevronIcon, { className: "dads-horizontal-menu__chevron" })] }), _jsx(MegaMenu, { id: menuId, children: children })] })) : (_jsx(Anchor, { className: "dads-horizontal-menu__item-inner", href: href, "aria-current": current ? "page" : undefined, children: content })) }));
}
