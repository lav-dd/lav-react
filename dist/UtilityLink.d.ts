import type { ComponentProps, ReactNode } from "react";
export interface UtilityLinkProps extends ComponentProps<"a"> {
    href: string;
    /** 文字の前のアイコン。svgに dads-utility-link__lead-icon を付ける */
    icon?: ReactNode;
}
export declare function UtilityLink({ icon, className, children, ...rest }: UtilityLinkProps): import("react").JSX.Element;
