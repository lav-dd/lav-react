"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { cx } from "./internal/cx.js";
import { useControllable, useMergedRef } from "./internal/hooks.js";
const controls = {
    prev: { step: -1, label: "前のページ", path: "m7.9 12 8-8-1.4-1.4L5.1 12l9.4 9.4 1.4-1.4z" },
    next: { step: 1, label: "次のページ", path: "M9 2.6 7.6 4l8 8-8 8L9 21.4l9.4-9.4z" },
};
export function PageNavigation({ total, page: pageProp, defaultPage = 1, onPageChange, variant = "arrow", size = "lg", label = "ページ", className, ref, ...rest }) {
    const [page, setPage] = useControllable(pageProp, defaultPage, onPageChange);
    const nav = useRef(null);
    useEffect(() => {
        import("lav-css/components/page-navigation-motion.js");
    }, []);
    const renderControl = (name) => {
        const { step, label, path } = controls[name];
        const isArrow = variant === "arrow";
        const icon = (_jsx("svg", { className: isArrow ? undefined : "dads-button__icon", width: "24", height: "24", viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: path, fill: "currentcolor" }) }));
        return (_jsx("button", { className: isArrow ? "dads-page-navigation__arrow-button" : "dads-button", type: "button", "data-type": isArrow ? undefined : variant, "data-size": size, "data-control": name, onClick: () => {
                flushSync(() => setPage(page + step));
                // 端のページでは押したボタンがなくなるので、残ったほうへフォーカスを移す
                if (!nav.current?.contains(document.activeElement)) {
                    nav.current?.querySelector("button")?.focus();
                }
            }, children: isArrow ? (_jsxs(_Fragment, { children: [icon, _jsx("span", { className: "dads-u-visually-hidden", children: label })] })) : name === "prev" ? (_jsxs(_Fragment, { children: [icon, label] })) : (_jsxs(_Fragment, { children: [label, icon] })) }));
    };
    return (_jsxs("nav", { ...rest, ref: useMergedRef(nav, ref), className: cx("dads-page-navigation", className), "aria-label": label, children: [page > 1 && renderControl("prev"), _jsx("span", { className: "dads-page-navigation__counter", children: `${page} / ${total}` }), page < total && renderControl("next")] }));
}
