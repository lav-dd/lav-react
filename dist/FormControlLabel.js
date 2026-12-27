"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { FormControlContext } from "./internal/form-control.js";
export function FormControlLabel({ label, size = "md", group = false, htmlFor, requirement, status, support, error, direction = "vertical", className, "aria-describedby": describedby, children, ...rest }) {
    const uid = useId();
    const inputId = htmlFor ?? `${uid}-control`;
    const labelId = `${uid}-label`;
    const messageIds = cx(error && `${uid}-error`, support && `${uid}-support`);
    const Root = group ? "fieldset" : "div";
    const labelContent = (_jsxs(_Fragment, { children: [label, " ", requirement && (_jsx("span", { className: "dads-form-control-label__requirement", "data-required": requirement === "required" ? "true" : undefined, children: requirement === "required" ? "※必須" : "任意" })), " ", status && _jsx("span", { className: "dads-form-control-label__status", children: status })] }));
    return (_jsxs(Root, { ...rest, className: cx("dads-form-control-label", className), "data-size": size, "data-direction": direction === "horizontal" ? "horizontal" : undefined, "aria-describedby": group ? cx(messageIds, describedby) : describedby, children: [group ? (_jsx("legend", { className: "dads-form-control-label__legend", children: _jsx("span", { id: labelId, className: "dads-form-control-label__label", children: labelContent }) })) : (_jsx("label", { id: labelId, className: "dads-form-control-label__label", htmlFor: inputId, children: labelContent })), support && (_jsx("p", { id: `${uid}-support`, className: "dads-form-control-label__support-text", children: support })), _jsxs("div", { className: "dads-form-control-label__field", children: [_jsx(FormControlContext, { value: {
                            id: group ? undefined : inputId,
                            describedby: group ? undefined : messageIds,
                            labelId,
                            name: `${uid}-name`,
                            invalid: Boolean(error),
                        }, children: children }), error && (_jsx("p", { id: `${uid}-error`, className: "dads-form-control-label__error-text", children: error }))] })] }));
}
