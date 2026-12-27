"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
/* Textareaの中でだけ使う。待ち時間と文は、lav-cssの textarea-counter.js に合わせている */
export function TextareaCounter({ length, max }) {
    const remaining = max - length;
    const [message, setMessage] = useState({ assertive: "", polite: "" });
    const announced = useRef(remaining);
    useEffect(() => {
        // 最初の表示では読み上げない
        if (announced.current === remaining)
            return;
        const wait = remaining < 0 ? 100 : Math.max(1, Math.log10(Math.max(1, remaining))) * 1000 + 100;
        const timer = setTimeout(() => {
            announced.current = remaining;
            setMessage(remaining < 0
                ? { assertive: `${-remaining}文字超過`, polite: "" }
                : { assertive: "", polite: `残り${remaining}文字` });
        }, wait);
        return () => {
            clearTimeout(timer);
            setMessage({ assertive: "", polite: "" });
        };
    }, [remaining]);
    return (_jsxs("span", { className: "dads-textarea__counter", "data-exceeded": remaining < 0 ? "" : undefined, children: [_jsx("span", { className: "dads-u-visually-hidden", "aria-live": "assertive", children: message.assertive }), _jsx("span", { className: "dads-u-visually-hidden", "aria-live": "polite", children: message.polite }), _jsx("span", { children: `${length} / ${max}` })] }));
}
