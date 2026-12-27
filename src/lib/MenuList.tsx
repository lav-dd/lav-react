"use client";

import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { MenuListContext, type MenuListSize, type MenuListVariant } from "./internal/menu-list.js";

export interface MenuListProps extends ComponentProps<"div"> {
  /** 見出し */
  heading?: string;
  /** 見出しの段階 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** standardは角丸、boxは端まで広がる四角 */
  variant?: MenuListVariant;
  size?: MenuListSize;
}

/** 中に MenuListItem を並べる */
export function MenuList({
  heading,
  headingLevel = 3,
  variant = "standard",
  size = "regular",
  className,
  children,
  ...rest
}: MenuListProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...rest} className={cx("dads-menu-list", className)}>
      {heading && (
        <Heading className="dads-menu-list__title" data-size={size}>
          <span className="dads-menu-list__label">{heading}</span>
        </Heading>
      )}
      <ul className="dads-menu-list__list">
        <MenuListContext value={{ variant, size, depth: 0 }}>{children}</MenuListContext>
      </ul>
    </div>
  );
}
