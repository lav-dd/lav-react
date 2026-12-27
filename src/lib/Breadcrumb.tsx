import { type ComponentProps, useId } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface BreadcrumbProps extends Omit<ComponentProps<"nav">, "children"> {
  /** 上の階層から順に並べる。最後が今のページになる */
  items: readonly { label: string; href?: string }[];
  /** 先頭にホームのアイコンを付ける */
  home?: boolean;
  label?: string;
  /** labelを画面にも出す */
  showLabel?: boolean;
}

export function Breadcrumb({
  items,
  home = false,
  label = "現在位置",
  showLabel = false,
  className,
  ...rest
}: BreadcrumbProps) {
  const labelId = useId();

  return (
    <nav {...rest} className={cx("dads-breadcrumb", className)} aria-labelledby={labelId}>
      <span
        id={labelId}
        className={showLabel ? "dads-breadcrumb__label" : "dads-u-visually-hidden"}
      >
        {label}
      </span>
      <p className="dads-breadcrumb__list">
        {items.map((item, i) =>
          i === items.length - 1 ? (
            <span key={i} className="dads-breadcrumb__item" aria-current="page">
              {item.label}
            </span>
          ) : (
            <span key={i} className="dads-breadcrumb__item">
              <Anchor className="dads-breadcrumb__link" href={item.href}>
                {home && i === 0 && (
                  <svg
                    className="dads-breadcrumb__link-icon"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M3 13L3 6L8 2L13 6V13H9V9H7V13H3Z" fill="currentcolor" />
                  </svg>
                )}{" "}
                {item.label}
              </Anchor>
              <span className="dads-breadcrumb__separator">
                <svg
                  className="dads-breadcrumb__separator-icon"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                >
                  <path d="M4.5 11L4 10.5L8 6.5L4 2.5L4.5 2L9 6.5L4.5 11Z" fill="currentcolor" />
                </svg>
              </span>
            </span>
          ),
        )}
      </p>
    </nav>
  );
}
