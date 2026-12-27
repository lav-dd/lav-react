import type { ComponentProps, ReactNode } from "react";
export interface MegaMenuBannerProps {
    label: string;
    href: string;
    /** _blankでは、文字の後ろに新規タブのアイコンが付く */
    target?: ComponentProps<"a">["target"];
    /** 画像。widthとheightは画像の本来の大きさ */
    image: {
        src: string;
        width: number;
        height: number;
    };
    /** 文字の前に置くアイコン。svgに className="dads-mega-menu__banner-front-icon" を付ける */
    icon?: ReactNode;
}
export declare function MegaMenuBanner({ label, href, target, image, icon }: MegaMenuBannerProps): import("react").JSX.Element;
