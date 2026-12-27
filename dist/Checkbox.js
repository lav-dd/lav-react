"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useMergedRef } from "./internal/hooks.js";
/** 中にラベルを書く。書かないときは aria-label を付ける */
export function Checkbox({ indeterminate = false, size = "md", className, children, ref, ...rest }) {
    const control = useFormControl();
    const input = useRef(null);
    // HTMLの属性がないので、描くたびに入れる。押すとブラウザがfalseに戻す
    useLayoutEffect(() => {
        input.current.indeterminate = indeterminate;
    });
    return (_jsxs("label", { className: cx("dads-checkbox", className), "data-size": size, children: [_jsx("span", { className: "dads-checkbox__checkbox", children: _jsx("input", { "aria-invalid": control?.invalid || undefined, ...rest, ref: useMergedRef(input, ref), className: "dads-checkbox__input", type: "checkbox" }) }), children && _jsx("span", { className: "dads-checkbox__label", children: children })] }));
}
