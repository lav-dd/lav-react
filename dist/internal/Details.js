"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useLayoutEffect, useRef } from "react";
import { useControllable, useMergedRef } from "./hooks.js";
export function Details({ open: openProp, defaultOpen = false, onOpenChange, onToggle, ref, ...rest }) {
    const [open, setOpen, revision] = useControllable(openProp, defaultOpen, onOpenChange);
    const details = useRef(null);
    // 押すと、ブラウザが先に開閉する。使う側がopenを変えなかったら、ここで元に戻す
    useLayoutEffect(() => {
        details.current.open = open;
    }, [open, revision]);
    return (_jsx("details", { ...rest, ref: useMergedRef(details, ref), open: open, onToggle: (event) => {
            onToggle?.(event);
            if (event.currentTarget.open !== open)
                setOpen(event.currentTarget.open);
        } }));
}
