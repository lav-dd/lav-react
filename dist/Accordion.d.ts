import { type DetailsProps } from "./internal/Details.js";
export interface AccordionProps extends DetailsProps {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 中身の最後に「先頭に戻る」リンクを付ける */
    backLink?: boolean;
}
export declare function Accordion({ heading, headingLevel, backLink, className, children, ...rest }: AccordionProps): import("react").JSX.Element;
