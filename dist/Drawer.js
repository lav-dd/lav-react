"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from "react";
import { HamburgerMenuButton } from "./HamburgerMenuButton.js";
import { cx } from "./internal/cx.js";
import { Dialog } from "./internal/Dialog.js";
import { useControllable } from "./internal/hooks.js";
import { isLeaving } from "./internal/links.js";
export function Drawer({ heading = "メニュー", open, defaultOpen = false, onOpenChange, onClose, placement = "left", className, children, ...rest }) {
    const headingId = useId();
    const state = useControllable(open, defaultOpen, onOpenChange);
    const [, setOpen] = state;
    const body = useRef(null);
    // ReactのonClickだと、ルーターのリンクが移動を引き受けたあとに届くので、見分けられない
    useEffect(() => {
        const { current: node } = body;
        const handle = (event) => {
            if (isLeaving(event))
                setOpen(false);
        };
        node.addEventListener("click", handle);
        return () => node.removeEventListener("click", handle);
    }, [setOpen]);
    return (_jsxs(Dialog, { ...rest, state: state, onClose: onClose, className: cx("dads-drawer", className), "data-placement": placement, "aria-labelledby": headingId, children: [_jsx("h2", { id: headingId, className: "dads-u-visually-hidden", children: heading }), _jsx("div", { className: "dads-drawer__header", children: _jsx(HamburgerMenuButton, { action: "close", onClick: () => setOpen(false) }) }), _jsx("div", { ref: body, className: "dads-drawer__body", children: children })] }));
}
