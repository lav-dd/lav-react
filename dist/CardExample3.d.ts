import type { ComponentProps, ReactNode } from "react";
export interface CardExample3Props extends ComponentProps<"div"> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    label?: string;
    avatar?: ComponentProps<"img"> & {
        src: string;
        alt: string;
    };
    image?: ComponentProps<"img"> & {
        src: string;
        alt: string;
    };
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: ReactNode;
}
/** 見出しがリンクのカード。著者のアイコンを付けられる */
export declare function CardExample3({ href, heading, headingLevel, label, avatar, image, actions, className, children, ...rest }: CardExample3Props): import("react").JSX.Element;
