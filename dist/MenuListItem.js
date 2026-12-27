"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext, useEffect, useRef, useState, } from "react";
import { useControllable } from "./internal/hooks.js";
import { NewTabIcon } from "./internal/icons.js";
import { MenuListContext } from "./internal/menu-list.js";
import { watch } from "./internal/scripts.js";
import { Anchor } from "./LinkProvider.js";
const load = () => import("lav-css/components/menu-list.js");
const isExpanded = (button) => button.getAttribute("aria-expanded") === "true";
/** 押したときの開閉は menu-list.js が行い、その結果を expanded に写す */
function Submenu({ state: [expanded, setExpanded, revision], content, children }) {
    const list = useContext(MenuListContext);
    const depth = list.depth + 1;
    const button = useRef(null);
    // 開閉の属性は menu-list.js が書き換えるので、Reactからは最初の値だけを書く
    const [initial] = useState(expanded);
    useEffect(() => {
        let isCurrent = true;
        load().then(({ toggleMenuList }) => {
            if (isCurrent && expanded !== isExpanded(button.current)) {
                toggleMenuList(button.current, expanded);
            }
        });
        return () => {
            isCurrent = false;
        };
    }, [expanded, revision]);
    useEffect(() => {
        const { current: node } = button;
        return watch(node, { attributeFilter: ["aria-expanded"] }, () => setExpanded(isExpanded(node)));
    }, [setExpanded]);
    return (_jsxs("li", { children: [_jsxs("button", { ref: button, className: "dads-menu-list__item", type: "button", "data-type": list.variant, "data-size": list.size, "aria-expanded": initial, "data-expanded": initial ? "" : undefined, children: [content, _jsx("svg", { className: "dads-menu-list__end-icon", width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentcolor", "aria-hidden": "true", children: _jsx("path", { d: "M12.5 17.1 3.5 8l1-1 8 8 8-8 1 1-9 9.1Z" }) })] }), _jsx("ul", { className: "dads-menu-list__list", style: { "--menu-list-indentation": depth }, hidden: !initial, children: _jsx(MenuListContext, { value: { ...list, depth }, children: children }) })] }));
}
export function MenuListItem({ label, href, target, current = false, icon, tailIcon, expanded, defaultExpanded = false, onExpandedChange, children, }) {
    const list = useContext(MenuListContext);
    const state = useControllable(expanded, defaultExpanded, onExpandedChange);
    const content = (_jsxs(_Fragment, { children: [icon, _jsxs("span", { className: "dads-menu-list__label", children: [label, " ", target === "_blank" && !children && _jsx(NewTabIcon, { className: "dads-menu-list__tail-icon" }), " ", tailIcon] })] }));
    if (children) {
        return (_jsx(Submenu, { state: state, content: content, children: children }));
    }
    return (_jsx("li", { children: _jsx(Anchor, { className: "dads-menu-list__item", href: href, target: target, "data-type": list.variant, "data-size": list.size, "data-current": current ? "" : undefined, "aria-current": current ? "page" : undefined, children: content }) }));
}
