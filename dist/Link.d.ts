import type { ComponentProps } from "react";
export interface LinkProps extends ComponentProps<"a"> {
    href: string;
}
export declare function Link({ className, children, ...rest }: LinkProps): import("react").JSX.Element;
