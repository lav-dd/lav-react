import type { ComponentProps, ReactNode } from "react";
export interface CardExample2Props extends ComponentProps<"div"> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: ComponentProps<"img"> & {
        src: string;
        alt: string;
    };
    link?: {
        href: string;
        label: string;
    };
    /** 右上に置くボタン */
    menu?: ReactNode;
}
/** 絵が横にあるカード。狭い画面では絵が上になる */
export declare function CardExample2({ heading, headingLevel, image, link, menu, className, children, ...rest }: CardExample2Props): import("react").JSX.Element;
