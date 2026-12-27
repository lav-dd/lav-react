import type { ComponentProps } from "react";
export interface SwitchModeOption<T> {
    value: T;
    label: string;
}
export interface SwitchModeProps<T> extends Omit<ComponentProps<"span">, "children" | "defaultValue"> {
    /** 切り替える2つのモード */
    options: readonly [SwitchModeOption<T>, SwitchModeOption<T>];
    /** 選んでいるモード。渡したら、onValueChange で受け取った値を入れ直す */
    value?: T;
    /** valueを渡さないときの、最初のモード。書かなければ1つ目 */
    defaultValue?: T;
    onValueChange?: (value: T) => void;
    disabled?: boolean;
}
export declare function SwitchMode<T>({ options: [first, second], value: valueProp, defaultValue, onValueChange, disabled, className, ...rest }: SwitchModeProps<T>): import("react").JSX.Element;
