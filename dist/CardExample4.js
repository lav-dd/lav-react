import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
/** メニューとボタンのあるカード */
export function CardExample4({ heading, headingLevel = 2, menu, actions, className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx("dads-card-example-4", className), children: [_jsx(Heading, { className: "dads-card-example-4__heading", children: heading }), menu && _jsx("div", { className: "dads-card-example-4__function", children: menu }), _jsx("div", { className: "dads-card-example-4__contents", children: children }), actions && _jsx("ul", { className: "dads-card-example-4__actions", children: actions })] }));
}
