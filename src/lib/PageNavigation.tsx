"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { cx } from "./internal/cx.js";
import { useControllable, useMergedRef } from "./internal/hooks.js";

export interface PageNavigationProps extends Omit<ComponentProps<"nav">, "children"> {
  /** 全部のページ数 */
  total: number;
  /** 今のページ。1から数える。渡したら、onPageChange で受け取った値を入れ直す */
  page?: number;
  /** pageを渡さないときの、最初のページ */
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** arrowは矢印だけ、ほかは文字付き */
  variant?: "arrow" | "text" | "outline";
  size?: "lg" | "md" | "sm" | "xs";
  /** ナビゲーションの名前。読み上げに使う */
  label?: string;
}

const controls = {
  prev: { step: -1, label: "前のページ", path: "m7.9 12 8-8-1.4-1.4L5.1 12l9.4 9.4 1.4-1.4z" },
  next: { step: 1, label: "次のページ", path: "M9 2.6 7.6 4l8 8-8 8L9 21.4l9.4-9.4z" },
};

export function PageNavigation({
  total,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  variant = "arrow",
  size = "lg",
  label = "ページ",
  className,
  ref,
  ...rest
}: PageNavigationProps) {
  const [page, setPage] = useControllable(pageProp, defaultPage, onPageChange);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    import("lav-css/components/page-navigation-motion.js");
  }, []);

  const renderControl = (name: "prev" | "next") => {
    const { step, label, path } = controls[name];
    const isArrow = variant === "arrow";
    const icon = (
      <svg
        className={isArrow ? undefined : "dads-button__icon"}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d={path} fill="currentcolor" />
      </svg>
    );
    return (
      <button
        className={isArrow ? "dads-page-navigation__arrow-button" : "dads-button"}
        type="button"
        data-type={isArrow ? undefined : variant}
        data-size={size}
        data-control={name}
        onClick={() => {
          flushSync(() => setPage(page + step));
          // 端のページでは押したボタンがなくなるので、残ったほうへフォーカスを移す
          if (!nav.current?.contains(document.activeElement)) {
            nav.current?.querySelector("button")?.focus();
          }
        }}
      >
        {isArrow ? (
          <>
            {icon}
            <span className="dads-u-visually-hidden">{label}</span>
          </>
        ) : name === "prev" ? (
          <>
            {icon}
            {label}
          </>
        ) : (
          <>
            {label}
            {icon}
          </>
        )}
      </button>
    );
  };

  return (
    <nav
      {...rest}
      ref={useMergedRef(nav, ref)}
      className={cx("dads-page-navigation", className)}
      aria-label={label}
    >
      {page > 1 && renderControl("prev")}
      {/* 数字の動きのスクリプトが前のページを読めるように、1つの文字列にする */}
      <span className="dads-page-navigation__counter">{`${page} / ${total}`}</span>
      {page < total && renderControl("next")}
    </nav>
  );
}
