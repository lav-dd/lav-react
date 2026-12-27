import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function Divider({ color = "solid-gray-420", appearance = "solid", width = 1, decorative = false, className, ...rest }) {
    const Line = decorative ? "div" : "hr";
    return (_jsx(Line, { ...rest, className: cx("dads-divider", className), "data-color": color, "data-style": appearance, "data-width": width }));
}
