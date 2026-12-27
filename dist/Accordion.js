"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Details } from "./internal/Details.js";
import { BackLinkIcon } from "./internal/icons.js";
export function Accordion({ heading, headingLevel = 3, backLink = false, className, children, ...rest }) {
    const summaryId = useId();
    const Heading = `h${headingLevel}`;
    return (_jsxs(Details, { ...rest, className: cx("dads-accordion", className), children: [_jsxs("summary", { id: summaryId, className: "dads-accordion__summary", children: [_jsx("span", { className: "dads-accordion__icon", children: _jsx("svg", { className: "dads-accordion__icon-svg", width: "24", height: "24", viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: "M3.3 7.3L12 16L20.7 7.3", fill: "none", stroke: "currentcolor", strokeWidth: "2" }) }) }), _jsx(Heading, { children: heading })] }), _jsx("div", { className: "dads-accordion__content", children: backLink ? (_jsxs(_Fragment, { children: [_jsx("div", { style: { marginBottom: "1lh" }, children: children }), _jsxs("a", { className: "dads-accordion__back-link", href: `#${summaryId}`, children: [_jsx(BackLinkIcon, { className: "dads-accordion__back-link-icon" }), "\u300C", heading, "\u300D\u306E\u5148\u982D\u306B\u623B\u308B"] })] })) : (children) })] }));
}
