import type { ComponentProps } from "react";
export interface NoticeBlockProps extends Omit<ComponentProps<"div">, "color"> {
    appearance?: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
    /** light-blueは、lavでは紫になる */
    color?: "gray" | "light-blue";
    heading?: string;
    /** 書かなければ、headingは見出しではなくただの文字になる */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
}
export declare function NoticeBlock({ appearance, color, heading, headingLevel, className, children, ...rest }: NoticeBlockProps): import("react").JSX.Element;
