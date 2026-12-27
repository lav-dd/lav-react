"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Details } from "./internal/Details.js";
import { BackLinkIcon, DisclosureIcon } from "./internal/icons.js";
export function Disclosure({ summary, backLink = false, className, children, ...rest }) {
    const summaryId = useId();
    return (_jsxs(Details, { ...rest, className: cx("dads-disclosure", className), children: [_jsxs("summary", { id: summaryId, className: "dads-disclosure__summary", children: [_jsx(DisclosureIcon, {}), summary] }), _jsx("div", { className: "dads-disclosure__content", children: backLink ? (_jsxs(_Fragment, { children: [_jsx("div", { style: { marginBottom: "1lh" }, children: children }), _jsxs("a", { className: "dads-disclosure__back-link", href: `#${summaryId}`, children: [_jsx(BackLinkIcon, { className: "dads-disclosure__back-link-icon" }), "\u300C", summary, "\u300D\u306E\u5148\u982D\u306B\u623B\u308B"] })] })) : (children) })] }));
}
