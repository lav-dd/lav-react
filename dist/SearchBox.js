"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "./Button.js";
import { Disclosure } from "./Disclosure.js";
import { cx } from "./internal/cx.js";
import { useControllable } from "./internal/hooks.js";
import { ChevronIcon, SearchIcon } from "./internal/icons.js";
/** valueやonChangeなどは、入力欄に付く */
export function SearchBox({ size = "lg", label = "検索", buttonLabel = "検索", scopes, scope: scopeProp, defaultScope = scopes?.[0]?.value ?? "", onScopeChange, scopeLabel = "検索対象", scopeName, detail, detailLabel = "詳細検索", detailOpen, defaultDetailOpen, onDetailOpenChange, className, ...rest }) {
    const [scope, setScope] = useControllable(scopeProp, defaultScope, onScopeChange);
    const submit = (_jsx(Button, { type: "submit", size: size, children: buttonLabel }));
    return (_jsxs("div", { className: cx("dads-search-box", className), "data-size": size, children: [_jsxs("div", { className: "dads-search-box__fields", children: [scopes && (_jsxs("label", { className: "dads-search-box__select", children: [_jsx("span", { children: scopeLabel }), _jsx("select", { name: scopeName, autoComplete: "off", disabled: rest.disabled, value: scope, onChange: (event) => setScope(event.currentTarget.value), children: scopes.map((option) => (_jsx("option", { value: option.value, children: option.label }, option.value))) }), _jsx(ChevronIcon, {})] })), _jsxs("label", { className: "dads-search-box__input", children: [_jsx(SearchIcon, {}), _jsx("span", { className: "dads-u-visually-hidden", children: label }), _jsx("input", { autoComplete: "off", ...rest, type: "search" })] })] }), detail && (_jsxs(Disclosure, { className: "dads-search-box__detail", summary: detailLabel, open: detailOpen, defaultOpen: defaultDetailOpen, onOpenChange: onDetailOpenChange, children: [detail, _jsx("div", { className: "dads-search-box__detail-actions", style: { marginTop: "1.5rem" }, children: submit })] })), submit] }));
}
