import { type DetailsProps } from "./internal/Details.js";
export interface DisclosureProps extends DetailsProps {
    /** 押すと開閉する行の文字 */
    summary: string;
    /** 中身の最後に「先頭に戻る」リンクを付ける */
    backLink?: boolean;
}
export declare function Disclosure({ summary, backLink, className, children, ...rest }: DisclosureProps): import("react").JSX.Element;
