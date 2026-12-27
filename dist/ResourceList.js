import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
export function ResourceList({ heading, headingLevel = 3, appearance = "frame", href, select, checked, defaultChecked, onChange, name, value, disabled, whole = true, label, support, sub, icon, action, className, ...rest }) {
    const inputId = useId();
    const Heading = `h${headingLevel}`;
    const body = (_jsxs(_Fragment, { children: [select && (_jsx("span", { className: `dads-${select}`, "data-size": "md", children: _jsx("span", { className: `dads-${select}__${select}`, children: _jsx("input", { id: inputId, className: `dads-${select}__input`, type: select, checked, defaultChecked, onChange, name, value, disabled }) }) })), icon, _jsxs("div", { className: "dads-resource-list__contents", children: [_jsx(Heading, { className: "dads-resource-list__title", children: select ? (_jsx("label", { htmlFor: inputId, children: heading })) : href !== undefined && !whole ? (_jsx(Anchor, { href: href, children: heading })) : (heading) }), label && (_jsx("div", { className: "dads-resource-list__label", children: _jsx("p", { children: label }) })), support && (_jsx("div", { className: "dads-resource-list__support", children: _jsx("p", { children: support }) }))] }), sub && (_jsx("div", { className: "dads-resource-list__sub", children: _jsx("p", { children: sub }) }))] }));
    return (_jsxs("div", { ...rest, className: cx("dads-resource-list", className), "data-style": appearance, "data-interaction": select && whole ? "whole" : undefined, children: [href !== undefined && whole && !select ? (_jsx(Anchor, { className: "dads-resource-list__body", href: href, children: body })) : (_jsx("div", { className: "dads-resource-list__body", children: body })), action && _jsx("div", { className: "dads-resource-list__action", children: action })] }));
}
