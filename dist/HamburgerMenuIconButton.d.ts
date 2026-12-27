import type { ComponentProps } from "react";
export interface HamburgerMenuIconButtonProps extends Omit<ComponentProps<"button">, "children"> {
    /** openは「メニュー」、closeは「閉じる」のボタン */
    action?: "open" | "close";
    /** 読み上げに使う名前。図の中の文字は変わらない */
    label?: string;
}
export declare function HamburgerMenuIconButton({ action, label, className, ...rest }: HamburgerMenuIconButtonProps): import("react").JSX.Element;
