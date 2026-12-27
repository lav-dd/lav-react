"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { Button } from "./Button.js";
import { cx } from "./internal/cx.js";
import { formatDate, parseDate } from "./internal/date.js";
import { useControllable, useMergedRef } from "./internal/hooks.js";
import { ChevronIcon, NextIcon, PreviousIcon } from "./internal/icons.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
const load = elementScripts(() => Promise.all([
    import("lav-css/components/calendar.js"),
    import("lav-css/components/calendar-motion.js"),
]));
// Reactは <template> の中身を content に入れないので、HTMLで渡す
const cellTemplate = {
    __html: '<td class="dads-calendar__data-cell" role="gridcell"><button class="dads-calendar__date" type="button" data-js-date-button></button></td>',
};
export function Calendar({ value: valueProp, defaultValue = "", onValueChange, min, max, className, ref, ...rest }) {
    const [value, setValue, revision] = useControllable(valueProp, defaultValue, onValueChange);
    const calendar = useRef(null);
    const isReady = useScripts(load);
    const shown = useRef("");
    useEffect(() => {
        // minとmaxが変わると、カレンダーは今日の月に戻る。選んだ日付の月を開き直す
        const next = `${value}/${min}/${max}`;
        if (!isReady || next === shown.current)
            return;
        shown.current = next;
        const element = calendar.current;
        const date = parseDate(value);
        element.setSelectedDate(date);
        if (date)
            element.setDisplayMonth(date.getFullYear(), date.getMonth());
    }, [isReady, value, min, max, revision]);
    return (_jsxs("dads-calendar", { role: "application", ...rest, ref: useMergedRef(calendar, ref), className: cx("dads-calendar", className), "min-date": min, "max-date": max, "ondate-selected": ({ detail }) => {
            const next = formatDate(detail.date);
            shown.current = `${next}/${min}/${max}`;
            setValue(next);
        }, children: [_jsx("div", { className: "dads-u-visually-hidden", children: _jsx("h2", { "data-js-calendar-heading": true, "aria-live": "polite" }) }), _jsxs("div", { className: "dads-calendar__controls", children: [_jsx("span", { className: "dads-select", children: _jsxs("span", { className: "dads-select__control", children: [_jsx("select", { className: "dads-select__select", "data-size": "sm", "aria-label": "\u5E74", "data-js-year-select": true }), _jsx(ChevronIcon, { className: "dads-select__chevron" })] }) }), _jsxs("div", { className: "dads-calendar__navigation", children: [_jsx(Button, { className: "dads-calendar__nav-button", variant: "outline", size: "sm", "data-js-prev-month-button": true, children: _jsx(PreviousIcon, { label: "\u524D\u306E\u6708" }) }), _jsx("p", { className: "dads-calendar__current-month", "data-js-current-month": true }), _jsx(Button, { className: "dads-calendar__nav-button", variant: "outline", size: "sm", "data-js-next-month-button": true, children: _jsx(NextIcon, { label: "\u6B21\u306E\u6708" }) })] })] }), _jsxs("table", { className: "dads-calendar__table", role: "grid", "data-js-calendar-table": true, children: [_jsx("thead", { children: _jsx("tr", { children: ["日", "月", "火", "水", "木", "金", "土"].map((day) => (_jsx("th", { className: "dads-calendar__header-cell", scope: "col", children: day }, day))) }) }), _jsx("tbody", { "data-js-calendar-tbody": true, children: _jsx("template", { "data-js-cell-template": true, dangerouslySetInnerHTML: cellTemplate }) })] }), _jsxs("div", { className: "dads-calendar__footer", children: [_jsx(Button, { variant: "text", size: "sm", "data-js-delete-button": true, children: "\u524A\u9664" }), _jsx(Button, { variant: "outline", size: "sm", "data-js-today-button": true, children: "\u4ECA\u65E5" })] })] }));
}
