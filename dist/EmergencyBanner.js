import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";
export function EmergencyBanner({ heading, headingLevel = 2, timestamp, dateTime, link, className, children, ...rest }) {
    const Heading = `h${headingLevel}`;
    return (_jsxs("article", { ...rest, className: cx("dads-emergency-banner", className), children: [_jsxs("header", { className: "dads-emergency-banner__header", children: [_jsx(Heading, { className: "dads-emergency-banner__heading", children: heading }), timestamp && (_jsx("time", { className: "dads-emergency-banner__timestamp", dateTime: dateTime, children: timestamp }))] }), _jsx("div", { className: "dads-emergency-banner__body", children: children }), link && (_jsx("div", { className: "dads-emergency-banner__action", children: _jsxs(Anchor, { className: "dads-emergency-banner__button", href: link.href, target: link.target, children: [link.label, " ", link.target === "_blank" && (_jsx("span", { className: "dads-emergency-banner__button-icon", children: _jsx(NewTabIcon, { className: "dads-emergency-banner__button-icon-glyph" }) }))] }) }))] }));
}
