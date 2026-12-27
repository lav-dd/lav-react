"use client";

import { type ComponentProps, useEffect, useId, useRef } from "react";
import { cx } from "./internal/cx.js";
import { useMergedRef } from "./internal/hooks.js";

export interface TocItem {
  label: string;
  /** 見出しへのリンク。#id の形で書く */
  href: string;
  children?: readonly TocItem[];
}

export interface TocProps extends Omit<ComponentProps<"nav">, "children"> {
  items: readonly TocItem[];
  heading?: string;
  /** 左の枠線 */
  border?: "dotted" | "solid";
}

const TocList = ({ items }: { items: readonly TocItem[] }) => (
  <ul className="dads-list" data-spacing="8">
    {items.map((item) => (
      <li key={item.href}>
        <a className="dads-link" href={item.href}>
          {item.label}
        </a>
        {item.children?.length ? <TocList items={item.children} /> : null}
      </li>
    ))}
  </ul>
);

export function Toc({
  items,
  heading = "このページの内容",
  border,
  className,
  ref,
  ...rest
}: TocProps) {
  const headingId = useId();
  const nav = useRef<HTMLElement>(null);
  const itemsKey = JSON.stringify(items);

  // 項目が変わったら、読んでいる見出しの印を置き直す。toc-motion.js は scroll で測り直す
  useEffect(() => {
    import("lav-css/components/toc-motion.js").then(() =>
      nav.current?.dispatchEvent(new Event("scroll")),
    );
  }, [itemsKey]);

  return (
    <nav
      {...rest}
      ref={useMergedRef(nav, ref)}
      className={cx("dads-toc", className)}
      data-border={border}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="dads-toc__heading">
        {heading}
      </h2>
      <TocList items={items} />
    </nav>
  );
}
