"use client";

import { type ReactNode, useId } from "react";
import { ChevronIcon } from "./internal/icons.js";
import { isLeaving } from "./internal/links.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import { Anchor } from "./LinkProvider.js";

export interface HorizontalMenuItemProps {
  label: string;
  /** リンク先。メガメニューを開く項目には書かない */
  href?: string;
  /** 今いるページの項目か */
  current?: boolean;
  /** 文字の前に置くアイコン。svgに className="dads-horizontal-menu__front-icon" を付ける */
  icon?: ReactNode;
  /** 開く面の中身。MegaMenuTitle、MegaMenuColumn、MegaMenuBannerMenu を並べる */
  children?: ReactNode;
}

const load = elementScripts(() =>
  Promise.all([
    import("lav-css/components/mega-menu.js"),
    import("lav-css/components/mega-menu-motion.js"),
  ]),
);

/**
 * 中のリンクで移動したら閉じる。
 * ReactのonClickだと、ルーターのリンクが移動を引き受けたあとに届くので、見分けられない
 */
function closeOnLeave(menu: HTMLElement) {
  const handle = (event: MouseEvent) => {
    if (isLeaving(event)) menu.hidePopover();
  };
  menu.addEventListener("click", handle);
  return () => menu.removeEventListener("click", handle);
}

function MegaMenu({ id, children }: { id: string; children: ReactNode }) {
  useScripts(load);
  return (
    <dads-mega-menu ref={closeOnLeave} id={id} className="dads-mega-menu" popover="auto">
      {children}
    </dads-mega-menu>
  );
}

export function HorizontalMenuItem({
  label,
  href,
  current = false,
  icon,
  children,
}: HorizontalMenuItemProps) {
  const menuId = useId();
  const content = (
    <>
      {icon}
      <span className="dads-horizontal-menu__label">{label}</span>
    </>
  );

  return (
    <li className="dads-horizontal-menu__item">
      {children ? (
        <>
          <button className="dads-horizontal-menu__item-inner" type="button" popoverTarget={menuId}>
            {content}
            <ChevronIcon className="dads-horizontal-menu__chevron" />
          </button>
          <MegaMenu id={menuId}>{children}</MegaMenu>
        </>
      ) : (
        <Anchor
          className="dads-horizontal-menu__item-inner"
          href={href}
          aria-current={current ? "page" : undefined}
        >
          {content}
        </Anchor>
      )}
    </li>
  );
}
