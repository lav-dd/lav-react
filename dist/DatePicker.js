"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Calendar } from "./Calendar.js";
import { cx } from "./internal/cx.js";
import { formatDate, parseDate } from "./internal/date.js";
import { useFormControl } from "./internal/form-control.js";
import { useControllable, useLatest } from "./internal/hooks.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
const load = elementScripts(() => Promise.all([
    import("lav-css/components/date-picker.js"),
    import("lav-css/components/date-picker-motion.js"),
]));
const fields = [
    { name: "year", label: "年", hook: { "data-js-year-input": "" } },
    { name: "month", label: "月", hook: { "data-js-month-input": "" } },
    { name: "day", label: "日", hook: { "data-js-day-input": "" } },
];
const split = (value) => (parseDate(value) ? value.split("-") : ["", "", ""]);
const join = (parts) => formatDate(parseDate(parts.map((text) => text.trim()).join("-")));
export function DatePicker({ value: valueProp, defaultValue = "", onValueChange, onInvalidChange, variant = "consolidated", size = "md", calendar = true, min, max, name, disabled = false, readOnly = false, className, "aria-describedby": describedby, "aria-invalid": ariaInvalid, ...rest }) {
    const control = useFormControl();
    const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
    const [parts, setParts] = useState(() => split(value));
    const [lastValue, setLastValue] = useState(value);
    useScripts(load);
    // 入力した結果ではなく、使う側がvalueを変えたときは、入力欄を合わせる
    if (value !== lastValue) {
        setLastValue(value);
        if (value !== join(parts))
            setParts(split(value));
    }
    const isInvalid = join(parts) === "" && parts.some((text) => text.trim() !== "");
    const wasInvalid = useRef(false);
    const latestOnInvalidChange = useLatest(onInvalidChange);
    useEffect(() => {
        if (isInvalid === wasInvalid.current)
            return;
        wasInvalid.current = isInvalid;
        latestOnInvalidChange.current?.(isInvalid);
    }, [isInvalid, latestOnInvalidChange]);
    const update = (next) => {
        setParts(next);
        setValue(join(next));
    };
    const hasError = control?.invalid || ariaInvalid === true || ariaInvalid === "true";
    const part = variant === "separated" ? "separated-" : "";
    return (_jsxs("dads-date-picker", { ...rest, className: cx("dads-date-picker", className), "data-type": variant, "ondate-selected": ({ detail }) => update(split(formatDate(detail.date))), children: [_jsxs("div", { className: "dads-date-picker__controls", "data-size": size, children: [_jsx("div", { className: `dads-date-picker__${part}inputs`, "data-error": hasError ? "" : undefined, "data-disabled": disabled ? "" : undefined, "data-readonly": readOnly ? "" : undefined, children: fields.map((field, index) => (_jsxs("label", { className: `dads-date-picker__${part}${field.name}`, children: [_jsx("span", { className: `dads-date-picker__${part}label`, children: field.label }), _jsx("input", { ...field.hook, className: `dads-date-picker__${part}input`, type: "text", inputMode: "numeric", pattern: "[0-9]+", autoComplete: "off", value: parts[index], onChange: (event) => update(parts.with(index, event.currentTarget.value)), disabled: disabled, readOnly: readOnly, "aria-invalid": hasError || undefined, "aria-describedby": cx(control?.describedby, describedby) })] }, field.name))) }), calendar && (_jsxs(_Fragment, { children: [_jsxs("button", { className: "dads-date-picker__calendar-button", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false", disabled: disabled || readOnly, "data-js-calendar-button": true, children: [_jsxs("svg", { className: "dads-date-picker__calendar-icon", width: "24", height: "24", viewBox: "0 0 24 24", role: "img", "aria-label": "\u30AB\u30EC\u30F3\u30C0\u30FC", children: [_jsx("rect", { x: "5", y: "10", width: "14", height: "10", fill: "Canvas" }), _jsx("path", { d: "M9 16.5C7.62 16.5 6.5 15.38 6.5 14C6.5 12.62 7.62 11.5 9 11.5C10.38 11.5 11.5 12.62 11.5 14C11.5 15.38 10.38 16.5 9 16.5ZM5 22C3.9 22 3 21.09 3 20V6C3 4.91 3.91 4 5 4H6V2H8V4H16V2H18V4H19C20.09 4 21 4.91 21 6V20C21 21.09 20.09 22 19 22H5ZM5 20H19V10H5V20Z", fill: "currentcolor" })] }), _jsx("svg", { className: "dads-date-picker__calendar-chevron", viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: "M12 17.1L3 8L4 7L12 15L20 7L21 8L12 17.1Z", fill: "currentcolor" }) })] }), _jsxs("div", { className: "dads-date-picker__calendar-popover", role: "dialog", "aria-label": "\u30AB\u30EC\u30F3\u30C0\u30FC", "aria-modal": "true", "data-js-calendar-popover": true, style: { display: "none" }, children: [_jsx("div", { className: "dads-date-picker__backdrop", "data-js-backdrop": true }), _jsx(Calendar, { min: min, max: max, "data-js-calendar": true })] })] }))] }), name && _jsx("input", { type: "hidden", name: name, value: value, disabled: disabled })] }, `${variant}/${calendar}`));
}
