"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { elementScripts, useScripts } from "./internal/scripts.js";
const load = elementScripts(() => import("lav-css/components/scroll-shadow.js"));
export function ScrollShadow({ padding = "0px", style, children, ...rest }) {
    useScripts(load);
    return (_jsx("dads-scroll-shadow", { ...rest, style: { ...style, "--scroll-shadow-padding": padding }, children: _jsx("div", { style: { display: "contents" }, children: children }) }));
}
