import { type ComponentProps, type ReactNode } from "react";
export interface MenuListItemProps {
    label: string;
    /** リンク先。子メニューを付けるときは書かない */
    href?: string;
    /** _blankでは、文字の後ろに新規タブのアイコンが付く */
    target?: ComponentProps<"a">["target"];
    /** 今いるページの項目か */
    current?: boolean;
    /** 文字の前に置くアイコン。svgに className="dads-menu-list__front-icon" を付ける */
    icon?: ReactNode;
    /** 文字の後ろに置くアイコン。svgに className="dads-menu-list__tail-icon" を付ける */
    tailIcon?: ReactNode;
    /** 子メニューを開いているか。渡したら、onExpandedChange で受け取った値を入れ直す */
    expanded?: boolean;
    /** expandedを渡さないときの、最初の状態 */
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    /** 子メニュー。MenuListItem を並べる */
    children?: ReactNode;
}
export declare function MenuListItem({ label, href, target, current, icon, tailIcon, expanded, defaultExpanded, onExpandedChange, children, }: MenuListItemProps): import("react").JSX.Element;
