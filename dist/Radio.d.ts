import type { ComponentProps } from "react";
export interface RadioProps extends Omit<ComponentProps<"input">, "size" | "type"> {
    size?: "lg" | "md" | "sm";
}
/**
 * 中にラベルを書く。書かないときは aria-label を付ける。
 * FormControlLabelのgroupの中では、nameを書かなくても1つのグループになる
 */
export declare function Radio({ size, className, children, ...rest }: RadioProps): import("react").JSX.Element;
