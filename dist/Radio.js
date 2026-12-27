"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
/**
 * 中にラベルを書く。書かないときは aria-label を付ける。
 * FormControlLabelのgroupの中では、nameを書かなくても1つのグループになる
 */
export function Radio({ size = "md", className, children, ...rest }) {
    const control = useFormControl();
    return (_jsxs("label", { className: cx("dads-radio", className), "data-size": size, children: [_jsx("span", { className: "dads-radio__radio", children: _jsx("input", { name: control?.name, "aria-invalid": control?.invalid || undefined, ...rest, className: "dads-radio__input", type: "radio" }) }), children && _jsx("span", { className: "dads-radio__label", children: children })] }));
}
