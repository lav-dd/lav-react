import type { ReactNode } from "react";

export interface MegaMenuBannerMenuProps {
  /** MegaMenuBanner を並べる */
  children: ReactNode;
}

export function MegaMenuBannerMenu({ children }: MegaMenuBannerMenuProps) {
  return (
    <div className="dads-mega-menu__banner-menu">
      <ul className="dads-mega-menu__banner-list">{children}</ul>
    </div>
  );
}
