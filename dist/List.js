import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function List({ marker, spacing, className, ...rest }) {
    return (_jsx("ul", { ...rest, className: cx("dads-list", className), "data-marker": marker, "data-spacing": spacing }));
}
