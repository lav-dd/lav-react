import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";
export function MegaMenuBanner({ label, href, target, image, icon }) {
    return (_jsx("li", { children: _jsxs(Anchor, { className: "dads-mega-menu__banner", href: href, target: target, children: [_jsx("img", { className: "dads-mega-menu__banner-image", ...image, alt: "" }), _jsxs("span", { className: "dads-mega-menu__banner-inner", children: [icon, _jsxs("span", { className: "dads-mega-menu__banner-label", children: [label, target === "_blank" && _jsx(NewTabIcon, { className: "dads-mega-menu__banner-tail-icon" })] }), _jsx("svg", { className: "dads-mega-menu__banner-end-icon", width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentcolor", "aria-hidden": "true", children: _jsx("path", { d: "m8 21 9-9-9-9 1.4-1.4L19.8 12 9.4 22.4z" }) })] })] }) }));
}
