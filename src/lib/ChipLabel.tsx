import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface ChipLabelProps extends Omit<ComponentProps<"span">, "color"> {
  appearance?: "text" | "outlined" | "filled-1" | "filled-2";
  color?:
    | "gray"
    | "blue"
    | "light-blue"
    | "cyan"
    | "green"
    | "lime"
    | "yellow"
    | "orange"
    | "red"
    | "magenta"
    | "purple";
}

export function ChipLabel({
  appearance = "filled-1",
  color = "purple",
  className,
  ...rest
}: ChipLabelProps) {
  return (
    <span
      {...rest}
      className={cx("dads-chip-label", className)}
      data-style={appearance}
      data-color={color}
    />
  );
}
