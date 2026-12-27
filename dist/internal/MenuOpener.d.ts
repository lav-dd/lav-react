import type { ComponentProps, ReactNode } from "react";
export interface MenuOpenerProps {
    /** ボタンの文字 */
    label: string;
    size?: "md" | "sm";
    appearance?: "text" | "outlined" | "filled";
    textWeight?: "normal" | "bold";
}
export declare const MenuOpener: ({ label, size, appearance, textWeight, icon, ...rest }: MenuOpenerProps & {
    icon?: ReactNode;
} & ComponentProps<"button">) => import("react").JSX.Element;
