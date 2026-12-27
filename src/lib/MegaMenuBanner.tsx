import type { ComponentProps, ReactNode } from "react";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";

export interface MegaMenuBannerProps {
  label: string;
  href: string;
  /** _blankでは、文字の後ろに新規タブのアイコンが付く */
  target?: ComponentProps<"a">["target"];
  /** 画像。widthとheightは画像の本来の大きさ */
  image: { src: string; width: number; height: number };
  /** 文字の前に置くアイコン。svgに className="dads-mega-menu__banner-front-icon" を付ける */
  icon?: ReactNode;
}

export function MegaMenuBanner({ label, href, target, image, icon }: MegaMenuBannerProps) {
  return (
    <li>
      <Anchor className="dads-mega-menu__banner" href={href} target={target}>
        <img className="dads-mega-menu__banner-image" {...image} alt="" />
        <span className="dads-mega-menu__banner-inner">
          {icon}
          <span className="dads-mega-menu__banner-label">
            {label}
            {target === "_blank" && <NewTabIcon className="dads-mega-menu__banner-tail-icon" />}
          </span>
          <svg
            className="dads-mega-menu__banner-end-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentcolor"
            aria-hidden="true"
          >
            <path d="m8 21 9-9-9-9 1.4-1.4L19.8 12 9.4 22.4z" />
          </svg>
        </span>
      </Anchor>
    </li>
  );
}
