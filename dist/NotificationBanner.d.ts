import { type ComponentProps, type ReactNode } from "react";
declare const icons: {
    success: {
        label: string;
        shape: import("react").JSX.Element;
    };
    error: {
        label: string;
        shape: import("react").JSX.Element;
    };
    warning: {
        label: string;
        shape: import("react").JSX.Element;
    };
    "info-1": {
        label: string;
        shape: import("react").JSX.Element;
    };
    "info-2": {
        label: string;
        shape: import("react").JSX.Element;
    };
};
export interface NotificationBannerProps extends Omit<ComponentProps<"div">, "hidden"> {
    heading: string;
    /** 種類。info-1は紫、info-2は灰色 */
    variant?: keyof typeof icons;
    /** color-chipは左に帯が付く */
    appearance?: "standard" | "color-chip";
    /** 見出しの段階 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 出しているか。渡したら、onOpenChange で受け取った値を入れ直す */
    open?: boolean;
    /** openを渡さないときの、最初の状態 */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 「閉じる」を出すか。幅48rem未満では、アイコンだけのボタンになる */
    closeButton?: boolean;
    /** 閉じる動きが終わったあとに呼ぶ */
    onClose?: () => void;
    /** 下に並べるボタン */
    actions?: ReactNode;
}
/** 「閉じる」を押したときは notification-banner.js が閉じ、その結果を open に写す */
export declare function NotificationBanner({ heading, variant, appearance, headingLevel, open: openProp, defaultOpen, onOpenChange, closeButton, onClose, actions, className, children, ref, ...rest }: NotificationBannerProps): import("react").JSX.Element;
export {};
