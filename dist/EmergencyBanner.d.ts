import type { ComponentProps } from "react";
export interface EmergencyBannerProps extends ComponentProps<"article"> {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 更新日時として見せる文字 */
    timestamp?: string;
    /** 更新日時の機械用の形。2026-12-24T06:00:00+09:00 など */
    dateTime?: string;
    /** 詳しいページへのリンク */
    link?: {
        href: string;
        label: string;
        target?: "_blank";
    };
}
export declare function EmergencyBanner({ heading, headingLevel, timestamp, dateTime, link, className, children, ...rest }: EmergencyBannerProps): import("react").JSX.Element;
