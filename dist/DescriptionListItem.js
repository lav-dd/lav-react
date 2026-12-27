import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function DescriptionListItem({ term, marker, className, children, ...rest }) {
    return (_jsxs("div", { ...rest, className: cx("dads-description-list__item", className), children: [_jsxs("dt", { children: [marker && _jsx("span", { children: marker }), term] }), _jsx("dd", { children: children })] }));
}
