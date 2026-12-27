import type { ReactNode } from "react";
import type { ElementProps } from "./internal/types.js";
export interface ScrollShadowProps extends ElementProps {
    /** 中身の左右に空ける幅。外側の余白まで影を広げるときに使う */
    padding?: string;
    /** 横に長い中身。表など */
    children: ReactNode;
}
export declare function ScrollShadow({ padding, style, children, ...rest }: ScrollShadowProps): import("react").JSX.Element;
