"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { useControllable } from "./internal/hooks.js";
export function SwitchMode({ options: [first, second], value: valueProp, defaultValue = first.value, onValueChange, disabled = false, className, ...rest }) {
    const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
    const renderOption = (option) => (_jsx("button", { className: "dads-switch-mode__option", type: "button", role: "switch", "aria-checked": option.value === value, disabled: disabled, 
        // どちらを押しても、もう一方に切り替わる。選んでいるほうを押したときも同じ
        onClick: () => setValue(first.value === value ? second.value : first.value), children: _jsx("span", { className: "dads-switch-mode__label", children: option.label }) }));
    return (_jsxs("span", { ...rest, className: cx("dads-switch-mode", className), children: [renderOption(first), _jsxs("svg", { className: "dads-switch-mode__control", viewBox: "0 0 60 28", width: "60", height: "28", "aria-hidden": "true", children: [_jsx("rect", { className: "dads-switch-mode__rail", x: "7", y: "7", width: "46", height: "14", rx: "7", strokeWidth: "2" }), _jsx("circle", { className: "dads-switch-mode__thumb", cx: "14", cy: "14", r: "13", strokeWidth: "2" })] }), renderOption(second)] }));
}
