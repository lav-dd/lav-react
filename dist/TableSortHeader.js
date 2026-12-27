import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
const icons = {
    none: "M17 18.11L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM8 5.88L12.27 10L13 9.3L7.5 4L2 9.3L2.73 10L7 5.88V20H8V5.88Z",
    ascending: "M17 18.12L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM14 8.92L11.73 11L9 8.52V20H6V8.52L3.27 11L1 8.93L7.5 3L14 8.93Z",
    descending: "M7 5.88L2.73 10L2 9.3L7.5 4L13 9.3L12.27 10L8 5.88V20H7V5.88ZM10 15.08L12.27 13L15 15.48V4H18V15.48L20.73 13L23 15.07L16.5 21L10 15.07Z",
};
export function TableSortHeader({ sort, onClick, className, children, ...rest }) {
    return (_jsx("th", { scope: "col", ...rest, className: cx("dads-table__sort-header", className), "aria-sort": sort, children: _jsx("div", { className: "dads-table__sort-inner", children: _jsx("div", { className: "dads-table__sort-label", children: _jsxs("button", { className: "dads-table__sort-button", type: "button", onClick: onClick, children: [children, _jsx("span", { className: "dads-table__sort-icon", children: _jsx("svg", { className: "dads-table__sort-svg", width: "24", height: "24", fill: "currentcolor", "aria-hidden": "true", children: _jsx("path", { d: icons[sort ?? "none"] }) }) })] }) }) }) }));
}
