import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface HeadingProps extends Omit<ComponentProps<"div">, "ref"> {
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: 64 | 57 | 45 | 36 | 32 | 28 | 24 | 20 | 18 | 16;
  /** 左に印を付ける */
  chip?: boolean;
  /** 下線の太さ（px） */
  rule?: 8 | 6 | 4 | 2;
  /** 見出しの上に置く小さい文字 */
  shoulder?: string;
}

export function Heading({
  headingLevel = 2,
  size = 36,
  chip = false,
  rule,
  shoulder,
  className,
  children,
  ...rest
}: HeadingProps) {
  const Group = shoulder ? "hgroup" : "div";
  const Tag = `h${headingLevel}` as const;

  return (
    <Group
      {...rest}
      className={cx("dads-heading", className)}
      data-size={size}
      data-chip={chip ? "" : undefined}
      data-rule={rule}
    >
      {shoulder && <p className="dads-heading__shoulder">{shoulder}</p>}
      <Tag className="dads-heading__heading">{children}</Tag>
    </Group>
  );
}
