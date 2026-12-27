import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface DividerProps extends Omit<ComponentProps<"hr">, "color" | "ref"> {
  color?: "solid-gray-420" | "solid-gray-536" | "black";
  appearance?: "solid" | "dashed";
  width?: 1 | 2 | 3 | 4;
  /** 話題の区切りではない、飾りの線にする */
  decorative?: boolean;
}

export function Divider({
  color = "solid-gray-420",
  appearance = "solid",
  width = 1,
  decorative = false,
  className,
  ...rest
}: DividerProps) {
  const Line = decorative ? "div" : "hr";

  return (
    <Line
      {...rest}
      className={cx("dads-divider", className)}
      data-color={color}
      data-style={appearance}
      data-width={width}
    />
  );
}
