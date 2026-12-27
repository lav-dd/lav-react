"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
const load = elementScripts(() => import("lav-css/components/scroll-shadow.js"));
export function Table({ size, width, cellBorder, rowStripe = false, rowHoverHighlight = false, selectable = false, caption, className, ...rest }) {
    // はみ出したときに、横へ続くことを影で示す
    useScripts(load);
    const Frame = caption ? "figure" : "div";
    return (_jsx("dads-scroll-shadow", { style: { "--scroll-shadow-padding": "0px" }, children: _jsxs(Frame, { className: cx("dads-table", className), style: { flexGrow: 1 }, "data-size": size, "data-row-stripe": rowStripe ? "" : undefined, "data-row-hover-highlight": rowHoverHighlight ? "" : undefined, "data-selectable": selectable ? "" : undefined, children: [caption && _jsx("figcaption", { className: "dads-table__caption", children: caption }), _jsx("table", { ...rest, className: "dads-table__table", "data-width": width, "data-cell-border": cellBorder === true ? "" : cellBorder })] }) }));
}
