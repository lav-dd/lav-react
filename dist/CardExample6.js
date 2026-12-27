import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
/** チェックボックスで選ぶカード */
export function CardExample6({ heading, headingLevel = 2, image, checked, defaultChecked, onChange, name, value, disabled, className, children, ...rest }) {
    const inputId = useId();
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx("dads-card-example-6", className), children: [_jsxs("div", { className: "dads-card-example-6__main", children: [_jsx(Heading, { className: "dads-card-example-6__heading", children: _jsx("label", { htmlFor: inputId, children: heading }) }), _jsx("p", { className: "dads-card-example-6__contents", children: children })] }), _jsxs("div", { className: "dads-card-example-6__image", children: [_jsx("span", { className: "dads-card-example-6__checkbox", children: _jsx("span", { className: "dads-checkbox", "data-size": "sm", children: _jsx("span", { className: "dads-checkbox__checkbox", children: _jsx("input", { id: inputId, className: "dads-checkbox__input", type: "checkbox", checked, defaultChecked, onChange, name, value, disabled }) }) }) }), _jsx("img", { ...image, className: "dads-card-example-6__image-img" })] })] }));
}
