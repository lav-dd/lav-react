import type { ComponentProps } from "react";
export interface HamburgerMenuButtonProps extends Omit<ComponentProps<"button">, "children"> {
    /** openは「メニュー」、closeは「閉じる」のボタン */
    action?: "open" | "close";
    /** ボタンの文字 */
    label?: string;
}
export declare function HamburgerMenuButton({ action, label, className, ...rest }: HamburgerMenuButtonProps): import("react").JSX.Element;
