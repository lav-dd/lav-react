import type { ComponentProps } from "react";
export interface TableProps extends Omit<ComponentProps<"table">, "width"> {
    /** denseは行を詰める */
    size?: "dense";
    width?: "full";
    /** セルの罫線。trueは四方。"top bottom" のように並べられる */
    cellBorder?: true | string;
    rowStripe?: boolean;
    rowHoverHighlight?: boolean;
    /** チェックした行に色を付ける */
    selectable?: boolean;
    caption?: string;
}
export declare function Table({ size, width, cellBorder, rowStripe, rowHoverHighlight, selectable, caption, className, ...rest }: TableProps): import("react").JSX.Element;
