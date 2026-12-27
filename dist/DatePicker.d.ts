import type { ElementProps } from "./internal/types.js";
export interface DatePickerProps extends ElementProps {
    /**
     * 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字。
     * 渡したら、onValueChange で受け取った値を入れ直す
     */
    value?: string;
    /** valueを渡さないときの、最初の日付 */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** 何か入力されているのに日付として正しくないとき、trueで呼ぶ。直るとfalseで呼ぶ */
    onInvalidChange?: (invalid: boolean) => void;
    /** consolidatedは年月日を1つの枠にまとめ、separatedは3つに分ける */
    variant?: "consolidated" | "separated";
    size?: "lg" | "md" | "sm";
    /** カレンダーから選ぶボタンを付ける */
    calendar?: boolean;
    /** カレンダーで選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
    min?: string;
    /** カレンダーで選べる最後の日。YYYY-MM-DD */
    max?: string;
    /** 付けると、フォームからvalueを送る */
    name?: string;
    disabled?: boolean;
    readOnly?: boolean;
}
export declare function DatePicker({ value: valueProp, defaultValue, onValueChange, onInvalidChange, variant, size, calendar, min, max, name, disabled, readOnly, className, "aria-describedby": describedby, "aria-invalid": ariaInvalid, ...rest }: DatePickerProps): import("react").JSX.Element;
