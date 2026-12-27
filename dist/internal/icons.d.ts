interface IconProps {
    className?: string;
}
export declare const CloseIcon: ({ className }: IconProps) => import("react").JSX.Element;
/** 図の下側に「閉じる」の文字が入っている */
export declare const CompactCloseIcon: ({ className, label, }: IconProps & {
    label?: string;
}) => import("react").JSX.Element;
export declare const NewTabIcon: ({ className }: IconProps) => import("react").JSX.Element;
export declare const BackLinkIcon: ({ className }: IconProps) => import("react").JSX.Element;
export declare const ChevronIcon: ({ className, size }: IconProps & {
    size?: number;
}) => import("react").JSX.Element;
export declare const PreviousIcon: ({ label }: {
    label?: string;
}) => import("react").JSX.Element;
export declare const NextIcon: ({ label }: {
    label?: string;
}) => import("react").JSX.Element;
export declare const SearchIcon: () => import("react").JSX.Element;
export declare const DisclosureIcon: () => import("react").JSX.Element;
export {};
