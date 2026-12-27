import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function ChipLabel({ appearance = "filled-1", color = "purple", className, ...rest }) {
    return (_jsx("span", { ...rest, className: cx("dads-chip-label", className), "data-style": appearance, "data-color": color }));
}
