"use client";

import { type ReactNode, useId } from "react";
import { cx } from "./internal/cx.js";
import { MenuOpener, type MenuOpenerProps } from "./internal/MenuOpener.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

export interface MenuListBoxProps extends ElementProps, MenuOpenerProps {
  /** ボタンの文字の前に置くアイコン。svgに className="dads-menu-list-box__opener-icon" を付ける */
  icon?: ReactNode;
  /** MenuListBoxItem を並べる */
  children: ReactNode;
}

const load = elementScripts(() =>
  Promise.all([
    import("lav-css/components/menu-list-box.js"),
    import("lav-css/components/menu-list-box-motion.js"),
  ]),
);

export function MenuListBox({
  label,
  size = "md",
  appearance = "outlined",
  textWeight = "normal",
  icon,
  className,
  children,
  ...rest
}: MenuListBoxProps) {
  useScripts(load);
  const uid = useId();

  return (
    <dads-menu-list-box {...rest} className={cx("dads-menu-list-box", className)}>
      <MenuOpener
        {...{ label, size, appearance, textWeight, icon }}
        id={`${uid}-opener`}
        aria-controls={`${uid}-menu`}
        aria-haspopup="menu"
      />
      <div className="dads-menu-list-box__popup" data-js-popup hidden>
        <div className="dads-menu-list">
          <ul
            id={`${uid}-menu`}
            className="dads-menu-list__list"
            data-js-menu
            role="menu"
            aria-labelledby={`${uid}-opener`}
          >
            {children}
          </ul>
        </div>
      </div>
    </dads-menu-list-box>
  );
}
