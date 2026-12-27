"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useFormReset, useMergedRef } from "./internal/hooks.js";
import { TextareaCounter } from "./internal/TextareaCounter.js";
export function Textarea({ max, className, "aria-describedby": describedby, onChange, ref, ...rest }) {
    const control = useFormControl();
    const textarea = useRef(null);
    // valueを渡されないときに、文字数を数えるために持つ
    const [typed, setTyped] = useState(String(rest.defaultValue ?? ""));
    const { length } = rest.value === undefined ? typed : String(rest.value ?? "");
    const exceeded = max === undefined ? 0 : Math.max(0, length - max);
    useFormReset(textarea, () => setTyped(textarea.current.value));
    useEffect(() => {
        textarea.current.setCustomValidity(exceeded ? `${exceeded}文字超過しています` : "");
    }, [exceeded]);
    return (_jsxs("span", { className: cx("dads-textarea", className), children: [_jsx("textarea", { id: control?.id, rows: 4, "aria-invalid": control?.invalid || undefined, ...rest, ref: useMergedRef(textarea, ref), className: "dads-textarea__textarea", "aria-describedby": cx(control?.describedby, describedby), onChange: (event) => {
                    setTyped(event.currentTarget.value);
                    onChange?.(event);
                } }), max !== undefined && _jsx(TextareaCounter, { length: length, max: max })] }));
}
