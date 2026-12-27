import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
/** 絵が横にあるカード。狭い画面では絵が上になる */
export function CardExample2({ heading, headingLevel = 2, image, link, menu, className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx("dads-card-example-2", className), children: [_jsxs("div", { className: "dads-card-example-2__main", children: [_jsxs("div", { className: "dads-card-example-2__main-header", children: [_jsx(Heading, { className: "dads-card-example-2__heading", children: heading }), menu && _jsx("div", { className: "dads-card-example-2__function", children: menu })] }), _jsx("p", { className: "dads-card-example-2__contents", children: children }), link && (_jsxs(_Fragment, { children: [_jsx("div", { className: "dads-card-example-2__divider" }), _jsx("div", { className: "dads-card-example-2__links", children: _jsx(Anchor, { className: "dads-card-example-2__learn-more", href: link.href, children: link.label }) })] }))] }), _jsx("div", { className: "dads-card-example-2__image", children: _jsx("img", { ...image, className: "dads-card-example-2__image-img" }) })] }));
}
