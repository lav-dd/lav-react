import type { ComponentProps } from "react";
export interface ImageProps extends ComponentProps<"img"> {
    src: string;
    alt: string;
    href?: string;
    bordered?: boolean;
    fullWidth?: boolean;
    caption?: string;
    /** キャプションの枠 */
    captionAppearance?: "dashed" | "solid";
}
export declare function Image({ href, bordered, fullWidth, caption, captionAppearance, className, ...rest }: ImageProps): import("react").JSX.Element;
