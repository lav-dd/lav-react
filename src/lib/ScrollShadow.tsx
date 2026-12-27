"use client";

import type { CSSProperties, ReactNode } from "react";
import { elementScripts, useScripts } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

export interface ScrollShadowProps extends ElementProps {
  /** 中身の左右に空ける幅。外側の余白まで影を広げるときに使う */
  padding?: string;
  /** 横に長い中身。表など */
  children: ReactNode;
}

const load = elementScripts(() => import("lav-css/components/scroll-shadow.js"));

export function ScrollShadow({ padding = "0px", style, children, ...rest }: ScrollShadowProps) {
  useScripts(load);

  return (
    <dads-scroll-shadow
      {...rest}
      style={{ ...style, "--scroll-shadow-padding": padding } as CSSProperties}
    >
      {/* 影はスクリプトが最後に足す。中身があとから増えても、影の後ろに回らないように囲む */}
      <div style={{ display: "contents" }}>{children}</div>
    </dads-scroll-shadow>
  );
}
