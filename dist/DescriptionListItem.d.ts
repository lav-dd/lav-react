import type { ComponentProps, ReactNode } from "react";
export interface DescriptionListItemProps extends ComponentProps<"div"> {
    term: string;
    /** 項目名の前に置く番号かアイコン */
    marker?: ReactNode;
}
export declare function DescriptionListItem({ term, marker, className, children, ...rest }: DescriptionListItemProps): import("react").JSX.Element;
