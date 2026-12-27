import type { ReactNode } from "react";
export interface MenuListBoxItemProps {
    label: string;
    /** 選んだときに呼ぶ。一覧は自動で閉じる */
    onClick?: () => void;
    /** 文字の前に置くアイコン。svgに className="dads-menu-list__front-icon" を付ける */
    icon?: ReactNode;
    /** 文字の後ろに置くアイコン。svgに className="dads-menu-list__tail-icon" を付ける */
    tailIcon?: ReactNode;
}
export declare function MenuListBoxItem({ label, onClick, icon, tailIcon }: MenuListBoxItemProps): import("react").JSX.Element;
