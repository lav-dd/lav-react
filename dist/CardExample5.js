import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
/** 絵の上に日付が載るカード */
export function CardExample5({ href, heading, headingLevel = 2, image, month, day, label, actions, className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx("dads-card-example-5", className), children: [_jsx(Anchor, { className: "dads-card-example-5__link", href: href, children: _jsxs(Heading, { className: "dads-card-example-5__heading", children: [_jsx("img", { ...image, className: "dads-card-example-5__image-img" }), _jsxs("span", { className: "dads-card-example-5__image-label", children: [_jsxs("span", { className: "dads-card-example-5__month", children: [month, "\u6708"] }), _jsxs("span", { className: "dads-card-example-5__date", children: [day, _jsx("span", { className: "dads-u-visually-hidden", children: "\u65E5" })] })] }), label && _jsx("span", { className: "dads-card-example-5__label", children: label }), _jsx("b", { className: "dads-card-example-5__title", children: heading })] }) }), _jsxs("div", { className: "dads-card-example-5__sub", children: [_jsx("div", { className: "dads-card-example-5__contents", children: children }), actions && _jsx("ul", { className: "dads-card-example-5__actions", children: actions })] })] }));
}
