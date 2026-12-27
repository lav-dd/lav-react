import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface ListProps extends ComponentProps<"ul"> {
  /** 番号を付ける。番号は、各項目の最初の span に書く */
  marker?: "number";
  /** 項目の間隔（px） */
  spacing?: 4 | 8 | 12;
}

export function List({ marker, spacing, className, ...rest }: ListProps) {
  return (
    <ul
      {...rest}
      className={cx("dads-list", className)}
      data-marker={marker}
      data-spacing={spacing}
    />
  );
}
