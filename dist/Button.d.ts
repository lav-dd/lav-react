import type { ComponentProps } from "react";
export type ButtonProps = {
    variant?: "solid-fill" | "outline" | "text";
    size?: "lg" | "md" | "sm" | "xs";
    disabled?: boolean;
} & (({
    href: string;
} & Omit<ComponentProps<"a">, "href">) | ({
    href?: undefined;
} & Omit<ComponentProps<"button">, "disabled">));
export declare function Button({ variant, size, disabled, className, ...rest }: ButtonProps): import("react").JSX.Element;
