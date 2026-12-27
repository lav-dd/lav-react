"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { cx } from "./internal/cx.js";
import { useControllable, useLatest, useMergedRef } from "./internal/hooks.js";
import { CompactCloseIcon } from "./internal/icons.js";
import { watch } from "./internal/scripts.js";
const info = (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "10", fill: "currentcolor" }), _jsx("circle", { cx: "12", cy: "8", r: "1", fill: "Canvas" }), _jsx("path", { d: "M11 11h2v6h-2z", fill: "Canvas" })] }));
const icons = {
    success: {
        label: "成功",
        shape: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "10", fill: "currentcolor" }), _jsx("path", { d: "m17.6 9.6-7 7-4.3-4.3L7.7 11l2.9 2.9 5.7-5.6 1.3 1.4Z", fill: "Canvas" })] })),
    },
    error: {
        label: "エラー",
        shape: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M8.25 21 3 15.75v-7.5L8.25 3h7.5L21 8.25v7.5L15.75 21h-7.5Z", fill: "currentcolor" }), _jsx("path", { d: "m12 13.4-2.85 2.85-1.4-1.4L10.6 12 7.75 9.15l1.4-1.4L12 10.6l2.85-2.85 1.4 1.4L13.4 12l2.85 2.85-1.4 1.4L12 13.4Z", fill: "Canvas" })] })),
    },
    warning: {
        label: "警告",
        shape: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M1 21 12 2l11 19H1Z", fill: "currentcolor" }), _jsx("path", { d: "M13 15h-2v-5h2v5Z", fill: "Canvas" }), _jsx("circle", { cx: "12", cy: "17", r: "1", fill: "Canvas" })] })),
    },
    "info-1": { label: "インフォメーション", shape: info },
    "info-2": { label: "インフォメーション", shape: info },
};
const load = () => import("lav-css/components/notification-banner.js");
/** 「閉じる」を押したときは notification-banner.js が閉じ、その結果を open に写す */
export function NotificationBanner({ heading, variant = "info-1", appearance = "standard", headingLevel = 2, open: openProp, defaultOpen = true, onOpenChange, closeButton = true, onClose, actions, className, children, ref, ...rest }) {
    const closeId = useId();
    const [open, setOpen, revision] = useControllable(openProp, defaultOpen, onOpenChange);
    const banner = useRef(null);
    const isRequested = useRef(false);
    const latest = useLatest({ open, onClose });
    // hidden は notification-banner.js が書き換えるので、Reactからは最初の値だけを書く
    const [initial] = useState(open);
    useEffect(() => {
        load();
    }, []);
    useEffect(() => {
        const node = banner.current;
        if (open)
            node.hidden = false;
        else if (!node.hidden) {
            isRequested.current = true;
            load().then(({ closeNotificationBanner }) => closeNotificationBanner(node));
        }
    }, [open, revision]);
    useEffect(() => {
        const node = banner.current;
        return watch(node, { attributeFilter: ["hidden"] }, () => {
            if (!node.hidden)
                return;
            // 閉じる動きの途中で open が true に戻ったときは、出し直す
            const isReopened = isRequested.current && latest.current.open;
            isRequested.current = false;
            if (isReopened) {
                node.hidden = false;
                return;
            }
            setOpen(false);
            latest.current.onClose?.();
        });
    }, [setOpen, latest]);
    const Heading = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, ref: useMergedRef(banner, ref), className: cx("dads-notification-banner", className), "data-style": appearance, "data-type": variant, hidden: !initial, children: [_jsxs(Heading, { className: "dads-notification-banner__heading", children: [_jsx("svg", { className: "dads-notification-banner__icon", width: "24", height: "24", viewBox: "0 0 24 24", role: "img", "aria-label": icons[variant].label, children: icons[variant].shape }), _jsx("span", { className: "dads-notification-banner__heading-text", children: heading })] }), closeButton && (_jsxs(_Fragment, { children: [_jsxs("button", { className: "dads-notification-banner__close", type: "button", "aria-labelledby": closeId, children: [_jsx("svg", { className: "dads-notification-banner__close-icon", width: "24", height: "24", viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: "m6.4 18.6-1-1 5.5-5.6-5.6-5.6 1.1-1 5.6 5.5 5.6-5.6 1 1.1L13 12l5.6 5.6-1 1L12 13l-5.6 5.6Z", fill: "currentcolor" }) }), _jsx("span", { id: closeId, className: "dads-notification-banner__close-label", children: "\u9589\u3058\u308B" })] }), _jsx("button", { className: "dads-notification-banner__mobile-close", type: "button", children: _jsx(CompactCloseIcon, { className: "dads-notification-banner__mobile-close-icon" }) })] })), children && _jsx("div", { className: "dads-notification-banner__body", children: children }), actions && _jsx("div", { className: "dads-notification-banner__actions", children: actions })] }));
}
