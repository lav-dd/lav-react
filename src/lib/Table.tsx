"use client";

import type { ComponentProps, CSSProperties } from "react";
import { cx } from "./internal/cx.js";
import { elementScripts, useScripts } from "./internal/scripts.js";

export interface TableProps extends Omit<ComponentProps<"table">, "width"> {
  /** denseは行を詰める */
  size?: "dense";
  width?: "full";
  /** セルの罫線。trueは四方。"top bottom" のように並べられる */
  cellBorder?: true | string;
  rowStripe?: boolean;
  rowHoverHighlight?: boolean;
  /** チェックした行に色を付ける */
  selectable?: boolean;
  caption?: string;
}

const load = elementScripts(() => import("lav-css/components/scroll-shadow.js"));

export function Table({
  size,
  width,
  cellBorder,
  rowStripe = false,
  rowHoverHighlight = false,
  selectable = false,
  caption,
  className,
  ...rest
}: TableProps) {
  // はみ出したときに、横へ続くことを影で示す
  useScripts(load);
  const Frame = caption ? "figure" : "div";

  return (
    <dads-scroll-shadow style={{ "--scroll-shadow-padding": "0px" } as CSSProperties}>
      <Frame
        className={cx("dads-table", className)}
        style={{ flexGrow: 1 }}
        data-size={size}
        data-row-stripe={rowStripe ? "" : undefined}
        data-row-hover-highlight={rowHoverHighlight ? "" : undefined}
        data-selectable={selectable ? "" : undefined}
      >
        {caption && <figcaption className="dads-table__caption">{caption}</figcaption>}
        <table
          {...rest}
          className="dads-table__table"
          data-width={width}
          data-cell-border={cellBorder === true ? "" : cellBorder}
        />
      </Frame>
    </dads-scroll-shadow>
  );
}
