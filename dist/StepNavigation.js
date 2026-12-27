import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
const icons = {
    editing: "M5.8 20c-.5 0-1-.2-1.3-.5-.3-.4-.5-.8-.5-1.3V5.6c0-.5.2-.9.5-1.3.4-.3.8-.5 1.3-.5h8L12 5.6H5.8v12.6h12.6V12l1.8-1.8v8c0 .5-.2 1-.5 1.3-.4.3-.8.5-1.3.5H5.8Zm3.6-5.4v-3.8l8.3-8.3a1.8 1.8 0 0 1 2.5 0l1.3 1.3.4.6a1.7 1.7 0 0 1 0 1.3c-.1.3-.2.5-.4.6l-8.3 8.3H9.4Zm1.8-1.8h1.3l5.2-5.2L17 7l-.7-.7-5.2 5.2v1.3Z",
    error: "M1 21 12 2l11 19H1Zm3.5-2h15L12 6 4.5 19Zm7.5-1c.3 0 .5-.1.7-.3.2-.2.3-.4.3-.7a1 1 0 0 0-.3-.7 1 1 0 0 0-.7-.3 1 1 0 0 0-.7.3 1 1 0 0 0-.3.7c0 .3.1.5.3.7.2.2.4.3.7.3Zm-1-3h2v-5h-2v5Z",
};
const labels = {
    done: "済み",
    "completed-1": "完了",
    "completed-2": "完了",
    editing: "編集中",
    error: "エラー",
    skipped: "スキップされました",
    reached: "",
};
function StepMark({ state }) {
    const hasIcon = state === "editing" || state === "error";
    return (_jsxs(_Fragment, { children: [(state === "done" || state === "completed-1" || state === "completed-2") && (_jsx("span", { className: "dads-step-navigation__state-icon", children: _jsxs("svg", { className: "dads-step-navigation__state-check", width: "24", height: "24", viewBox: "0 0 24 24", "aria-hidden": "true", children: [_jsx("circle", { cx: "12", cy: "12", r: "12" }), state !== "done" && (_jsx("circle", { className: "dads-step-navigation__check-ring", cx: "12", cy: "12", r: "10.25", strokeWidth: "1.5" })), _jsx("path", { d: "M10 17.5 19.8 8l-1.5-1.5-8.1 8-4.1-4L4.5 12l5.6 5.5Z" })] }) })), hasIcon && (_jsx("span", { className: "dads-step-navigation__state-icon", children: _jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: icons[state] }) }) })), labels[state] && (_jsx("span", { className: hasIcon ? "dads-step-navigation__state-label" : "dads-u-visually-hidden", children: labels[state] }))] }));
}
export function StepNavigation({ steps, current, orientation = "horizontal", size = "normal", className, ...rest }) {
    const Root = steps.some((step) => step.href !== undefined) ? "nav" : "div";
    const stateOf = (step, number) => {
        if (step.state || current === undefined || number > current)
            return step.state;
        return number === current ? "reached" : "done";
    };
    return (_jsxs(Root, { ...rest, className: cx("dads-step-navigation", className), "data-orientation": orientation, "data-size": size, children: [current !== undefined && (_jsxs("p", { className: "dads-u-visually-hidden", children: ["\u5168", steps.length, "\u30B9\u30C6\u30C3\u30D7\u4E2D\u3001", current, "\u30B9\u30C6\u30C3\u30D7\u76EE"] })), _jsx("ul", { children: steps.map((step, i) => {
                    const state = stateOf(step, i + 1);
                    const header = {
                        className: "dads-step-navigation__header",
                        children: (_jsxs(_Fragment, { children: [_jsx("span", { className: "dads-u-visually-hidden", children: "\u30B9\u30C6\u30C3\u30D7" }), _jsxs("span", { className: "dads-step-navigation__number", children: [i + 1, state && _jsx(StepMark, { state: state })] }), _jsx("span", { className: "dads-step-navigation__title", children: step.heading })] })),
                    };
                    return (_jsxs("li", { className: "dads-step-navigation__step", "data-state": state, "aria-current": i + 1 === current ? "true" : undefined, "data-first": i === 0 ? "" : undefined, "data-last": i === steps.length - 1 ? "" : undefined, children: [step.href === undefined ? (_jsx("span", { ...header })) : (_jsx(Anchor, { ...header, href: step.href })), step.description && (_jsx("p", { className: "dads-step-navigation__description", children: step.description }))] }, i));
                }) })] }));
}
