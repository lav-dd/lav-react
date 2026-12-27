"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, } from "react";
import { flushSync } from "react-dom";
import { cx } from "./internal/cx.js";
import { useControllable } from "./internal/hooks.js";
export function Tab({ label, tabs, selected: selectedProp, defaultSelected = "", onSelectedChange, position = "top", keys = "arrow", headingLevel = 3, activation = "auto", className, ...rest }) {
    const uid = useId();
    const [selected, setSelected] = useControllable(selectedProp, defaultSelected, onSelectedChange);
    const list = useRef(null);
    const panels = useRef(null);
    const Heading = `h${headingLevel}`;
    // 選んでいたタブがなくなったときは、最初のタブを開く
    const index = Math.max(tabs.findIndex((tab) => tab.id === selected), 0);
    useEffect(() => {
        import("lav-css/components/tab-motion.js");
    }, []);
    const select = (to) => {
        if (to !== index)
            setSelected(tabs[to].id);
    };
    const handleLinkClick = (event, to) => {
        event.preventDefault();
        flushSync(() => select(to));
        panels.current.children[to]?.querySelector(":scope > :first-child")?.focus();
    };
    const handleKeyDown = (event, from) => {
        const last = tabs.length - 1;
        const to = {
            ArrowLeft: from === 0 ? last : from - 1,
            ArrowUp: from === 0 ? last : from - 1,
            ArrowRight: from === last ? 0 : from + 1,
            ArrowDown: from === last ? 0 : from + 1,
            Home: 0,
            End: last,
        }[event.key];
        if (to === undefined)
            return;
        event.preventDefault();
        list.current.children[to].focus();
        if (activation === "auto")
            select(to);
    };
    const tabList = keys === "tab" ? (_jsx("ul", { className: "dads-tab__list", "aria-label": label, children: tabs.map((tab, i) => (_jsx("li", { children: _jsx("a", { className: "dads-tab__tab", href: `#${uid}-panel-${tab.id}`, "aria-current": i === index ? "true" : undefined, onClick: (event) => handleLinkClick(event, i), children: _jsx("span", { children: tab.label }) }) }, tab.id))) })) : (_jsx("div", { ref: list, className: "dads-tab__list", role: "tablist", "aria-label": label, children: tabs.map((tab, i) => (_jsx("button", { id: `${uid}-tab-${tab.id}`, className: "dads-tab__tab", type: "button", role: "tab", "aria-selected": i === index, "aria-controls": `${uid}-panel-${tab.id}`, tabIndex: i === index ? 0 : -1, onClick: () => select(i), onKeyDown: (event) => handleKeyDown(event, i), children: _jsx("span", { children: tab.label }) }, tab.id))) }));
    return (_jsxs("div", { ...rest, className: cx("dads-tab", className), "data-position": position, children: [position !== "bottom" && tabList, _jsx("div", { ref: panels, className: "dads-tab__panels", children: tabs.map((tab, i) => (_jsxs("div", { id: `${uid}-panel-${tab.id}`, className: "dads-tab__panel", ...(keys === "arrow" && {
                        role: "tabpanel",
                        tabIndex: 0,
                        "aria-labelledby": `${uid}-tab-${tab.id}`,
                    }), hidden: i !== index, children: [keys === "tab" && (_jsx(Heading, { className: "dads-u-visually-hidden", tabIndex: -1, children: tab.label })), tab.content] }, tab.id))) }), position === "bottom" && tabList] }));
}
