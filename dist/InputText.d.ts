import type { ComponentProps } from "react";
export interface InputTextProps extends Omit<ComponentProps<"input">, "size"> {
    size?: "lg" | "md" | "sm";
}
export declare function InputText({ size, className, "aria-describedby": describedby, ...rest }: InputTextProps): import("react").JSX.Element;
