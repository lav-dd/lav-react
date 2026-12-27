import type { ComponentProps } from "react";
export interface ListProps extends ComponentProps<"ul"> {
    /** 番号を付ける。番号は、各項目の最初の span に書く */
    marker?: "number";
    /** 項目の間隔（px） */
    spacing?: 4 | 8 | 12;
}
export declare function List({ marker, spacing, className, ...rest }: ListProps): import("react").JSX.Element;
