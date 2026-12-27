"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { ChevronIcon } from "./internal/icons.js";
/** 中にoptionを並べる */
export function Select({ size = "md", className, "aria-describedby": describedby, ...rest }) {
    const control = useFormControl();
    return (_jsx("span", { className: cx("dads-select", className), children: _jsxs("span", { className: "dads-select__control", children: [_jsx("select", { id: control?.id, "aria-invalid": control?.invalid || undefined, ...rest, className: "dads-select__select", "data-size": size, "aria-describedby": cx(control?.describedby, describedby) }), _jsx(ChevronIcon, { className: "dads-select__chevron" })] }) }));
}
