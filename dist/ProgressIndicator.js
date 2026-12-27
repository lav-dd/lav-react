"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
const load = elementScripts(() => import("lav-css/components/progress-indicator.js"));
export function ProgressIndicator({ label = "読み込み中", value, active = true, shape = "circle", variant = "stacked", announce = false, announceInterval = 5, className, ...rest }) {
    useScripts(load);
    const isLine = shape === "line";
    const isSmall = variant === "inlined";
    const diameter = isSmall ? 24 : 48;
    const width = isLine ? (isSmall ? 80 : 240) : diameter;
    const height = isLine ? 4 : diameter;
    const line = { x1: 0, y1: 2, x2: width, y2: 2, strokeWidth: 4 };
    const circle = {
        cx: diameter / 2,
        cy: diameter / 2,
        r: isSmall ? 8 : 22,
        strokeWidth: isSmall ? 3 : 4,
    };
    return (_jsxs("dads-progress-indicator", { ...rest, className: cx("dads-progress-indicator", className), "data-type": variant, 
        // 要素のintentは読み取り専用で、Reactはプロパティがあると代入してエラーになる。
        // 大文字で書くと、属性として付く
        INTENT: announce ? "explicit" : "passive", "announce-interval": announceInterval, value: value, active: active, children: [_jsx("svg", { className: `dads-progress-indicator__${isLine ? "linear" : "spinner"}`, "data-js-indicator": true, width: width, height: height, viewBox: `0 0 ${width} ${height}`, stroke: "currentcolor", fill: "none", "aria-hidden": "true", children: isLine ? (_jsxs(_Fragment, { children: [_jsx("line", { className: "dads-progress-indicator__track", ...line }), _jsx("line", { className: "dads-progress-indicator__bar", ...line, pathLength: "100" }), _jsx("line", { className: "dads-progress-indicator__border", ...line, y1: "3.5", y2: "3.5", strokeWidth: "1" })] })) : (_jsxs(_Fragment, { children: [_jsx("circle", { className: "dads-progress-indicator__track", ...circle }), _jsx("g", { children: _jsx("g", { children: _jsx("circle", { className: "dads-progress-indicator__bar", ...circle, pathLength: "100" }) }) }), _jsx("circle", { className: "dads-progress-indicator__border", ...circle, r: circle.r + 1.5, strokeWidth: "1" })] })) }), _jsxs("span", { className: "dads-progress-indicator__label", "data-js-label": true, children: [label, _jsx("span", { className: "dads-progress-indicator__percentage", "data-js-percentage": true })] })] }));
}
