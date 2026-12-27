import { type ComponentProps } from "react";
export interface CheckboxProps extends Omit<ComponentProps<"input">, "size" | "type"> {
    /** 一部だけ選んでいる状態。付けている間は、checkedより優先して見える */
    indeterminate?: boolean;
    size?: "lg" | "md" | "sm";
}
/** 中にラベルを書く。書かないときは aria-label を付ける */
export declare function Checkbox({ indeterminate, size, className, children, ref, ...rest }: CheckboxProps): import("react").JSX.Element;
