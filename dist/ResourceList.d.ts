import { type ComponentProps, type ReactNode } from "react";
export interface ResourceListProps extends Omit<ComponentProps<"div">, "onChange" | "children">, Pick<ComponentProps<"input">, "checked" | "defaultChecked" | "onChange" | "name" | "value" | "disabled"> {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    appearance?: "list" | "frame";
    href?: string;
    /** 選べる行にする。checkedやonChangeは、この入力欄に付く */
    select?: "checkbox" | "radio";
    /** 行全体を押せるようにする。falseにすると、押せるのは見出しだけになる */
    whole?: boolean;
    /** 見出しの上の小さい文字 */
    label?: string;
    /** 見出しの下の補足 */
    support?: string;
    /** 右端の補足 */
    sub?: string;
    icon?: ReactNode;
    /** 行の右に置くボタン。buttonに dads-resource-list__action-button を付ける */
    action?: ReactNode;
}
export declare function ResourceList({ heading, headingLevel, appearance, href, select, checked, defaultChecked, onChange, name, value, disabled, whole, label, support, sub, icon, action, className, ...rest }: ResourceListProps): import("react").JSX.Element;
