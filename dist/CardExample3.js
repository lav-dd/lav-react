import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
/** 見出しがリンクのカード。著者のアイコンを付けられる */
export function CardExample3({ href, heading, headingLevel = 2, label, avatar, image, actions, className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx("dads-card-example-3", className), children: [_jsxs("div", { className: "dads-card-example-3__main", children: [_jsxs("div", { className: "dads-card-example-3__main-header", children: [_jsxs("div", { className: "dads-card-example-3__heading", children: [_jsx(Heading, { className: "dads-card-example-3__title", children: _jsx(Anchor, { className: "dads-link", href: href, children: heading }) }), label && _jsx("span", { className: "dads-card-example-3__label", children: label })] }), avatar && (_jsx("img", { width: "64", height: "64", ...avatar, className: "dads-card-example-3__avatar" }))] }), _jsx("div", { className: "dads-card-example-3__contents", children: _jsx("p", { children: children }) })] }), (image || actions) && (_jsxs("div", { className: "dads-card-example-3__sub", children: [image && (_jsx("div", { className: "dads-card-example-3__contents", children: _jsx("p", { children: _jsx("img", { ...image }) }) })), actions && _jsx("ul", { className: "dads-card-example-3__actions", children: actions })] }))] }));
}
