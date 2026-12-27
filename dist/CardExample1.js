import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
/** 全体がリンクのカード */
export function CardExample1({ heading, headingLevel = 2, icon, className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs(Anchor, { ...rest, className: cx("dads-card-example-1", className), children: [icon && _jsx("div", { className: "dads-card-example-1__image", children: icon }), _jsxs("div", { className: "dads-card-example-1__main", children: [_jsx(Heading, { children: heading }), _jsx("p", { children: children })] })] }));
}
