"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
export function InputText({ size = "md", className, "aria-describedby": describedby, ...rest }) {
    const control = useFormControl();
    return (_jsx("span", { className: cx("dads-input-text", className), children: _jsx("input", { id: control?.id, "aria-invalid": control?.invalid || undefined, ...rest, className: "dads-input-text__input", "data-size": size, "aria-describedby": cx(control?.describedby, describedby) }) }));
}
