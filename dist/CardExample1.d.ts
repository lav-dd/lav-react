import type { ComponentProps, ReactNode } from "react";
export interface CardExample1Props extends ComponentProps<"a"> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    /** 絵の代わりに置くsvg */
    icon?: ReactNode;
}
/** 全体がリンクのカード */
export declare function CardExample1({ heading, headingLevel, icon, className, children, ...rest }: CardExample1Props): import("react").JSX.Element;
