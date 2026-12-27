import type { ComponentProps } from "react";
export interface HorizontalMenuProps extends ComponentProps<"nav"> {
    /** メニューの名前。読み上げに使う */
    label: string;
}
/** 中に HorizontalMenuItem を並べる */
export declare function HorizontalMenu({ label, className, children, ...rest }: HorizontalMenuProps): import("react").JSX.Element;
