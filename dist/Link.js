import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";
export function Link({ className, children, ...rest }) {
    return (_jsxs(Anchor, { ...rest, className: cx("dads-link", className), children: [children, rest.target === "_blank" && _jsx(NewTabIcon, { className: "dads-link__icon" })] }));
}
