import { type ComponentProps } from "react";
export interface TextareaProps extends ComponentProps<"textarea"> {
    /** 文字数の上限。入力した数を下に出す。超えても入力は止めず、フォームの送信を止める */
    max?: number;
}
export declare function Textarea({ max, className, "aria-describedby": describedby, onChange, ref, ...rest }: TextareaProps): import("react").JSX.Element;
