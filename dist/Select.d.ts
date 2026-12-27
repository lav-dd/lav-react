import type { ComponentProps } from "react";
export interface SelectProps extends Omit<ComponentProps<"select">, "size" | "multiple"> {
    size?: "lg" | "md" | "sm";
}
/** 中にoptionを並べる */
export declare function Select({ size, className, "aria-describedby": describedby, ...rest }: SelectProps): import("react").JSX.Element;
