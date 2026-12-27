import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function NoticeBlock({ appearance = "fill-solid", color = "light-blue", heading, headingLevel, className, children, ...rest }) {
    const Heading = headingLevel ? `h${headingLevel}` : "div";
    return (_jsxs("div", { role: "note", ...rest, className: cx("dads-notice-block", className), "data-style": appearance, "data-color": color, children: [heading && _jsx(Heading, { className: "dads-notice-block__header", children: heading }), _jsx("div", { className: "dads-notice-block__body", children: children })] }));
}
