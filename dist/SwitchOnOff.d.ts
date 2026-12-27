import type { ComponentProps } from "react";
export interface SwitchOnOffProps extends Omit<ComponentProps<"button">, "type" | "value" | "role" | "children"> {
    /** オンか。渡したら、onCheckedChange で受け取った値を入れ直す */
    checked?: boolean;
    /** checkedを渡さないときの、最初の状態 */
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    /** nameを付けると、オンのときにフォームから送る値。初期値は on */
    value?: string;
}
export declare function SwitchOnOff({ checked: checkedProp, defaultChecked, onCheckedChange, name, value, className, onClick, "aria-describedby": describedby, ...rest }: SwitchOnOffProps): import("react").JSX.Element;
