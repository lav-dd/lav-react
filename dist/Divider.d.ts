import type { ComponentProps } from "react";
export interface DividerProps extends Omit<ComponentProps<"hr">, "color" | "ref"> {
    color?: "solid-gray-420" | "solid-gray-536" | "black";
    appearance?: "solid" | "dashed";
    width?: 1 | 2 | 3 | 4;
    /** 話題の区切りではない、飾りの線にする */
    decorative?: boolean;
}
export declare function Divider({ color, appearance, width, decorative, className, ...rest }: DividerProps): import("react").JSX.Element;
