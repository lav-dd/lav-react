import type { ComponentProps } from "react";
export interface HeadingProps extends Omit<ComponentProps<"div">, "ref"> {
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    size?: 64 | 57 | 45 | 36 | 32 | 28 | 24 | 20 | 18 | 16;
    /** 左に印を付ける */
    chip?: boolean;
    /** 下線の太さ（px） */
    rule?: 8 | 6 | 4 | 2;
    /** 見出しの上に置く小さい文字 */
    shoulder?: string;
}
export declare function Heading({ headingLevel, size, chip, rule, shoulder, className, children, ...rest }: HeadingProps): import("react").JSX.Element;
