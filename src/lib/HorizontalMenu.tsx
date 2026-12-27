import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface HorizontalMenuProps extends ComponentProps<"nav"> {
  /** メニューの名前。読み上げに使う */
  label: string;
}

/** 中に HorizontalMenuItem を並べる */
export function HorizontalMenu({ label, className, children, ...rest }: HorizontalMenuProps) {
  return (
    <nav {...rest} aria-label={label}>
      <ul className={cx("dads-horizontal-menu", className)} data-js-mega-menu-navigation>
        {children}
      </ul>
    </nav>
  );
}
