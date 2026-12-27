import type { ComponentProps, MouseEventHandler } from "react";
export interface TableSortHeaderProps extends Omit<ComponentProps<"th">, "onClick"> {
    /** 並べ替えの向き。行の並べ替えは使う側で行う */
    sort?: "ascending" | "descending";
    onClick?: MouseEventHandler<HTMLButtonElement>;
}
export declare function TableSortHeader({ sort, onClick, className, children, ...rest }: TableSortHeaderProps): import("react").JSX.Element;
