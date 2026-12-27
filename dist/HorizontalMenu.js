import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
/** 中に HorizontalMenuItem を並べる */
export function HorizontalMenu({ label, className, children, ...rest }) {
    return (_jsx("nav", { ...rest, "aria-label": label, children: _jsx("ul", { className: cx("dads-horizontal-menu", className), "data-js-mega-menu-navigation": true, children: children }) }));
}
