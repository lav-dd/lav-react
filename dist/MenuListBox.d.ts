import { type ReactNode } from "react";
import { type MenuOpenerProps } from "./internal/MenuOpener.js";
import type { ElementProps } from "./internal/types.js";
export interface MenuListBoxProps extends ElementProps, MenuOpenerProps {
    /** ボタンの文字の前に置くアイコン。svgに className="dads-menu-list-box__opener-icon" を付ける */
    icon?: ReactNode;
    /** MenuListBoxItem を並べる */
    children: ReactNode;
}
export declare function MenuListBox({ label, size, appearance, textWeight, icon, className, children, ...rest }: MenuListBoxProps): import("react").JSX.Element;
