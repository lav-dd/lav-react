import { type ComponentProps } from "react";
export interface BreadcrumbProps extends Omit<ComponentProps<"nav">, "children"> {
    /** 上の階層から順に並べる。最後が今のページになる */
    items: readonly {
        label: string;
        href?: string;
    }[];
    /** 先頭にホームのアイコンを付ける */
    home?: boolean;
    label?: string;
    /** labelを画面にも出す */
    showLabel?: boolean;
}
export declare function Breadcrumb({ items, home, label, showLabel, className, ...rest }: BreadcrumbProps): import("react").JSX.Element;
