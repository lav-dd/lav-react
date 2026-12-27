import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function Blockquote({ className, ...rest }) {
    return _jsx("blockquote", { ...rest, className: cx("dads-blockquote", className) });
}
