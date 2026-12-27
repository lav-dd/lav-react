import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Anchor } from "./LinkProvider.js";
export function MegaMenuTitle({ heading, description, link }) {
    return (_jsxs("div", { className: "dads-mega-menu__title", children: [_jsx("h2", { className: "dads-mega-menu__heading", children: heading }), description && _jsx("p", { className: "dads-mega-menu__description", children: description }), link && (_jsx("p", { className: "dads-mega-menu__parent-link", children: _jsx(Anchor, { className: "dads-link", href: link.href, children: link.label }) }))] }));
}
