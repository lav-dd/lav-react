import type { ComponentProps } from "react";
export interface ChipLabelProps extends Omit<ComponentProps<"span">, "color"> {
    appearance?: "text" | "outlined" | "filled-1" | "filled-2";
    color?: "gray" | "blue" | "light-blue" | "cyan" | "green" | "lime" | "yellow" | "orange" | "red" | "magenta" | "purple";
}
export declare function ChipLabel({ appearance, color, className, ...rest }: ChipLabelProps): import("react").JSX.Element;
