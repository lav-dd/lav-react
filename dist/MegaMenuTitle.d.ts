export interface MegaMenuTitleProps {
    heading: string;
    description?: string;
    /** まとめのページへのリンク */
    link?: {
        label: string;
        href: string;
    };
}
export declare function MegaMenuTitle({ heading, description, link }: MegaMenuTitleProps): import("react").JSX.Element;
