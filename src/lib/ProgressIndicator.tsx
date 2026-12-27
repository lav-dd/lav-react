"use client";

import { cx } from "./internal/cx.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

export interface ProgressIndicatorProps extends ElementProps {
  label?: string;
  /** 進み具合。0から100まで。書かなければ、同じ動きをくり返す */
  value?: number;
  /** 表示するか */
  active?: boolean;
  shape?: "circle" | "line";
  /** 文字を下に置くか、横に置くか、白い面に載せるか */
  variant?: "stacked" | "inlined" | "stacked-underlay";
  /** 始まりと終わりを、読み上げに伝えるか */
  announce?: boolean;
  /** 途中の読み上げの間隔（秒） */
  announceInterval?: number;
}

const load = elementScripts(() => import("lav-css/components/progress-indicator.js"));

export function ProgressIndicator({
  label = "読み込み中",
  value,
  active = true,
  shape = "circle",
  variant = "stacked",
  announce = false,
  announceInterval = 5,
  className,
  ...rest
}: ProgressIndicatorProps) {
  useScripts(load);
  const isLine = shape === "line";
  const isSmall = variant === "inlined";
  const diameter = isSmall ? 24 : 48;
  const width = isLine ? (isSmall ? 80 : 240) : diameter;
  const height = isLine ? 4 : diameter;
  const line = { x1: 0, y1: 2, x2: width, y2: 2, strokeWidth: 4 };
  const circle = {
    cx: diameter / 2,
    cy: diameter / 2,
    r: isSmall ? 8 : 22,
    strokeWidth: isSmall ? 3 : 4,
  };

  return (
    <dads-progress-indicator
      {...rest}
      className={cx("dads-progress-indicator", className)}
      data-type={variant}
      // 要素のintentは読み取り専用で、Reactはプロパティがあると代入してエラーになる。
      // 大文字で書くと、属性として付く
      INTENT={announce ? "explicit" : "passive"}
      announce-interval={announceInterval}
      value={value}
      active={active}
    >
      <svg
        className={`dads-progress-indicator__${isLine ? "linear" : "spinner"}`}
        data-js-indicator
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        stroke="currentcolor"
        fill="none"
        aria-hidden="true"
      >
        {isLine ? (
          <>
            <line className="dads-progress-indicator__track" {...line} />
            <line className="dads-progress-indicator__bar" {...line} pathLength="100" />
            <line
              className="dads-progress-indicator__border"
              {...line}
              y1="3.5"
              y2="3.5"
              strokeWidth="1"
            />
          </>
        ) : (
          <>
            <circle className="dads-progress-indicator__track" {...circle} />
            <g>
              <g>
                <circle className="dads-progress-indicator__bar" {...circle} pathLength="100" />
              </g>
            </g>
            <circle
              className="dads-progress-indicator__border"
              {...circle}
              r={circle.r + 1.5}
              strokeWidth="1"
            />
          </>
        )}
      </svg>
      <span className="dads-progress-indicator__label" data-js-label>
        {label}
        <span className="dads-progress-indicator__percentage" data-js-percentage />
      </span>
    </dads-progress-indicator>
  );
}
