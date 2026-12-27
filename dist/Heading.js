import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function Heading({ headingLevel = 2, size = 36, chip = false, rule, shoulder, className, children, ...rest }) {
    const Group = shoulder ? "hgroup" : "div";
    const Tag = `h${headingLevel}`;
    return (_jsxs(Group, { ...rest, className: cx("dads-heading", className), "data-size": size, "data-chip": chip ? "" : undefined, "data-rule": rule, children: [shoulder && _jsx("p", { className: "dads-heading__shoulder", children: shoulder }), _jsx(Tag, { className: "dads-heading__heading", children: children })] }));
}
