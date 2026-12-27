"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from "react";
import { cx } from "./internal/cx.js";
import { useMergedRef } from "./internal/hooks.js";
const TocList = ({ items }) => (_jsx("ul", { className: "dads-list", "data-spacing": "8", children: items.map((item) => (_jsxs("li", { children: [_jsx("a", { className: "dads-link", href: item.href, children: item.label }), item.children?.length ? _jsx(TocList, { items: item.children }) : null] }, item.href))) }));
export function Toc({ items, heading = "このページの内容", border, className, ref, ...rest }) {
    const headingId = useId();
    const nav = useRef(null);
    const itemsKey = JSON.stringify(items);
    // 項目が変わったら、読んでいる見出しの印を置き直す。toc-motion.js は scroll で測り直す
    useEffect(() => {
        import("lav-css/components/toc-motion.js").then(() => nav.current?.dispatchEvent(new Event("scroll")));
    }, [itemsKey]);
    return (_jsxs("nav", { ...rest, ref: useMergedRef(nav, ref), className: cx("dads-toc", className), "data-border": border, "aria-labelledby": headingId, children: [_jsx("h2", { id: headingId, className: "dads-toc__heading", children: heading }), _jsx(TocList, { items: items })] }));
}
