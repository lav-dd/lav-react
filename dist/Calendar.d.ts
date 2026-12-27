import type { ElementProps } from "./internal/types.js";
export interface CalendarProps extends ElementProps {
    /**
     * 選んだ日付。YYYY-MM-DD。選んでいなければ空文字。
     * 渡したら、onValueChange で受け取った値を入れ直す
     */
    value?: string;
    /** valueを渡さないときの、最初の日付 */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** 選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
    min?: string;
    /** 選べる最後の日。YYYY-MM-DD */
    max?: string;
}
export declare function Calendar({ value: valueProp, defaultValue, onValueChange, min, max, className, ref, ...rest }: CalendarProps): import("react").JSX.Element;
