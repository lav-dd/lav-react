import type { ElementProps } from "./internal/types.js";
export interface ComboboxOption {
    value: string;
    label: string;
    /** ラベルの下に出す補足 */
    subLabel?: string;
    /** 並び替えと検索に使う読みがな */
    sortKey?: string;
    disabled?: boolean;
}
export interface ComboboxGroup {
    group: string;
    items: readonly ComboboxOption[];
    disabled?: boolean;
}
type Options = readonly (ComboboxOption | ComboboxGroup)[];
export type ComboboxSelectProps = {
    options: Options;
    size?: "lg" | "md" | "sm";
    placeholder?: string;
    /** 選択解除、並び替え、選択済みのみ表示の3つを、選択肢の上に付ける */
    controls?: boolean;
    name?: string;
    form?: string;
    required?: boolean;
    disabled?: boolean;
} & ({
    multiple?: false;
    /** 選んだ項目のvalue。選んでいなければ空文字。渡したら、onValueChange で受け取った値を入れ直す */
    value?: string;
    /** valueを渡さないときの、最初の値 */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
} | {
    multiple: true;
    /** 選んだ項目のvalueの配列。渡したら、onValueChange で受け取った値を入れ直す */
    value?: readonly string[];
    /** valueを渡さないときの、最初の値 */
    defaultValue?: readonly string[];
    onValueChange?: (value: string[]) => void;
}) & Omit<ElementProps, "onChange">;
export declare function ComboboxSelect({ options, value: valueProp, defaultValue, onValueChange, multiple, size, placeholder, controls, name, required, disabled, id, className, "aria-label": label, "aria-labelledby": labelledby, "aria-describedby": describedby, "aria-invalid": invalid, ref, ...rest }: ComboboxSelectProps): import("react").JSX.Element;
export {};
