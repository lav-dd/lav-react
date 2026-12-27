"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { useMergedRef } from "./hooks.js";
const load = () => import("lav-css/components/dialog-motion.js");
export function Dialog({ state: [open, setOpen, revision], onClose, ref, ...rest }) {
    const dialogRef = useRef(null);
    useEffect(() => {
        load();
    }, []);
    useEffect(() => {
        const dialog = dialogRef.current;
        if (open && !dialog.open)
            dialog.showModal();
        else if (!open && dialog.open)
            load().then(({ closeDialog }) => closeDialog(dialog));
    }, [open, revision]);
    return (_jsx("dialog", { ...rest, ref: useMergedRef(dialogRef, ref), onCancel: (event) => {
            // 中のファイル選択を取り消したときの cancel も、ここまで伝わってくる
            if (event.target !== event.currentTarget)
                return;
            event.preventDefault();
            setOpen(false);
        }, onClose: (event) => {
            if (event.target !== event.currentTarget)
                return;
            // 閉じる動きの途中で open が true に戻ったときは、開き直す
            if (open && event.currentTarget.hasAttribute("data-closing")) {
                event.currentTarget.showModal();
                return;
            }
            setOpen(false);
            onClose?.();
        } }));
}
