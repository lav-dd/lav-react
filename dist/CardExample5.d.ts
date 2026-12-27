import type { ComponentProps, ReactNode } from "react";
export interface CardExample5Props extends ComponentProps<"div"> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: ComponentProps<"img"> & {
        src: string;
        alt: string;
    };
    month: number;
    day: number;
    label?: string;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: ReactNode;
}
/** 絵の上に日付が載るカード */
export declare function CardExample5({ href, heading, headingLevel, image, month, day, label, actions, className, children, ...rest }: CardExample5Props): import("react").JSX.Element;
