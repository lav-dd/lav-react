"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, } from "react";
const LinkContext = createContext("a");
/** 部品の中のリンクで、ページを読み直さずに移動できるようにする */
export function LinkProvider({ component, children }) {
    return _jsx(LinkContext, { value: component, children: children });
}
/** 部品の中で使う <a>。ページの中へのリンクと、行き先のないリンクは、いつもただの <a> になる */
export function Anchor({ href, ...rest }) {
    const Component = useContext(LinkContext);
    return href === undefined || href.startsWith("#") ? (_jsx("a", { href: href, ...rest })) : (_jsx(Component, { href: href, ...rest }));
}
