import { type ReactNode } from "react";
import type { ElementProps } from "./internal/types.js";
export interface FormControlLabelProps extends Omit<ElementProps, "ref"> {
    label: string;
    size?: "lg" | "md" | "sm";
    /** ラジオボタンや日付ピッカーなど、入力欄が2つ以上あるときに付ける */
    group?: boolean;
    /** 中の入力欄のid。書かなければ自動で決まる */
    htmlFor?: string;
    requirement?: "required" | "optional";
    /** 「編集不可」など、ラベルの横に出す状態 */
    status?: string;
    support?: string;
    /** エラーの文。入れると、中の入力欄もエラーの表示になる */
    error?: string;
    /** horizontalは、幅48rem以上でラベルを左に置く */
    direction?: "vertical" | "horizontal";
    /** 入力欄 */
    children: ReactNode;
}
export declare function FormControlLabel({ label, size, group, htmlFor, requirement, status, support, error, direction, className, "aria-describedby": describedby, children, ...rest }: FormControlLabelProps): import("react").JSX.Element;
