import { type ReactNode } from "react";
export interface HorizontalMenuItemProps {
    label: string;
    /** リンク先。メガメニューを開く項目には書かない */
    href?: string;
    /** 今いるページの項目か */
    current?: boolean;
    /** 文字の前に置くアイコン。svgに className="dads-horizontal-menu__front-icon" を付ける */
    icon?: ReactNode;
    /** 開く面の中身。MegaMenuTitle、MegaMenuColumn、MegaMenuBannerMenu を並べる */
    children?: ReactNode;
}
export declare function HorizontalMenuItem({ label, href, current, icon, children, }: HorizontalMenuItemProps): import("react").JSX.Element;
