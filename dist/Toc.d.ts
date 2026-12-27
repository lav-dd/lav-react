import { type ComponentProps } from "react";
export interface TocItem {
    label: string;
    /** 見出しへのリンク。#id の形で書く */
    href: string;
    children?: readonly TocItem[];
}
export interface TocProps extends Omit<ComponentProps<"nav">, "children"> {
    items: readonly TocItem[];
    heading?: string;
    /** 左の枠線 */
    border?: "dotted" | "solid";
}
export declare function Toc({ items, heading, border, className, ref, ...rest }: TocProps): import("react").JSX.Element;
