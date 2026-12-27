import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
export function Breadcrumb({ items, home = false, label = "現在位置", showLabel = false, className, ...rest }) {
    const labelId = useId();
    return (_jsxs("nav", { ...rest, className: cx("dads-breadcrumb", className), "aria-labelledby": labelId, children: [_jsx("span", { id: labelId, className: showLabel ? "dads-breadcrumb__label" : "dads-u-visually-hidden", children: label }), _jsx("p", { className: "dads-breadcrumb__list", children: items.map((item, i) => i === items.length - 1 ? (_jsx("span", { className: "dads-breadcrumb__item", "aria-current": "page", children: item.label }, i)) : (_jsxs("span", { className: "dads-breadcrumb__item", children: [_jsxs(Anchor, { className: "dads-breadcrumb__link", href: item.href, children: [home && i === 0 && (_jsx("svg", { className: "dads-breadcrumb__link-icon", width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: _jsx("path", { d: "M3 13L3 6L8 2L13 6V13H9V9H7V13H3Z", fill: "currentcolor" }) })), " ", item.label] }), _jsx("span", { className: "dads-breadcrumb__separator", children: _jsx("svg", { className: "dads-breadcrumb__separator-icon", width: "12", height: "12", viewBox: "0 0 12 12", "aria-hidden": "true", children: _jsx("path", { d: "M4.5 11L4 10.5L8 6.5L4 2.5L4.5 2L9 6.5L4.5 11Z", fill: "currentcolor" }) }) })] }, i))) })] }));
}
