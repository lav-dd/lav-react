import type { ComponentProps, ReactNode } from "react";
export interface CardExample4Props extends ComponentProps<"div"> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    /** 右上に置くボタン */
    menu?: ReactNode;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: ReactNode;
}
/** メニューとボタンのあるカード */
export declare function CardExample4({ heading, headingLevel, menu, actions, className, children, ...rest }: CardExample4Props): import("react").JSX.Element;
