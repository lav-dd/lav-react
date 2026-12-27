import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { CloseIcon } from "./internal/icons.js";
export function HamburgerMenuButton({ action = "open", label = action === "open" ? "メニュー" : "閉じる", className, ...rest }) {
    return (_jsxs("button", { type: "button", ...rest, className: cx("dads-hamburger-menu-button", className), ...(action === "close" && { command: "close" }), children: [action === "close" ? (_jsx(CloseIcon, { className: "dads-hamburger-menu-button__icon" })) : (_jsx("svg", { className: "dads-hamburger-menu-button__icon", width: "24", height: "24", viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: "M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z", fill: "currentcolor" }) })), label] }));
}
