import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";
export function UtilityLink({ icon, className, children, ...rest }) {
    return (_jsxs(Anchor, { ...rest, className: cx("dads-utility-link", className), children: [icon, " ", _jsx("span", { className: "dads-utility-link__label", children: children }), " ", rest.target === "_blank" && _jsx(NewTabIcon, { className: "dads-utility-link__tail-icon" })] }));
}
