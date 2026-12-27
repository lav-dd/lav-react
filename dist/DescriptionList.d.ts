import type { ComponentProps } from "react";
export interface DescriptionListProps extends ComponentProps<"dl"> {
    /** customのときは、DescriptionListItemのmarkerに番号などを渡す */
    marker?: "bullet" | "custom";
}
export declare function DescriptionList({ marker, className, ...rest }: DescriptionListProps): import("react").JSX.Element;
