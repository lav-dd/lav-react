"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Dialog } from "./internal/Dialog.js";
import { useControllable } from "./internal/hooks.js";
import { CloseIcon } from "./internal/icons.js";
/** 開いた直後に、読み上げを見出しから始める。ReactのautoFocusは見出しに効かないので、属性を付ける */
const focusOnOpen = (heading) => heading?.setAttribute("autofocus", "");
export function ModalDialog({ heading, open, defaultOpen = false, onOpenChange, onClose, width, scroll = "outer", closeButton = true, actions, className, style, children, ...rest }) {
    const titleId = useId();
    const state = useControllable(open, defaultOpen, onOpenChange);
    const [, setOpen] = state;
    const body = _jsx("div", { className: "dads-modal-dialog__body", children: children });
    return (_jsx(Dialog, { ...rest, state: state, onClose: onClose, className: cx("dads-modal-dialog", className), "aria-labelledby": titleId, "data-scroll": scroll, style: width ? { "--modal-dialog-width": width, ...style } : style, children: _jsxs("div", { className: "dads-modal-dialog__dialog", children: [_jsxs("div", { className: "dads-modal-dialog__header", children: [_jsx("h2", { ref: focusOnOpen, id: titleId, className: "dads-modal-dialog__heading", tabIndex: -1, children: heading }), closeButton && (_jsxs("button", { className: "dads-modal-dialog__close", type: "button", onClick: () => setOpen(false), children: [_jsx(CloseIcon, { className: "dads-modal-dialog__close-icon" }), "\u9589\u3058\u308B"] }))] }), scroll === "inner" ? _jsx("div", { className: "dads-modal-dialog__scroll-area", children: body }) : body, actions && (_jsx("div", { className: "dads-modal-dialog__actions", style: { display: "flex", flexWrap: "wrap", justifyContent: "end", gap: "0.75rem" }, children: actions }))] }) }));
}
