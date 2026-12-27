import type { ComponentProps } from "react";
import { type MenuListSize, type MenuListVariant } from "./internal/menu-list.js";
export interface MenuListProps extends ComponentProps<"div"> {
    /** 見出し */
    heading?: string;
    /** 見出しの段階 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** standardは角丸、boxは端まで広がる四角 */
    variant?: MenuListVariant;
    size?: MenuListSize;
}
/** 中に MenuListItem を並べる */
export declare function MenuList({ heading, headingLevel, variant, size, className, children, ...rest }: MenuListProps): import("react").JSX.Element;
