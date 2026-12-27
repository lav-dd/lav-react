import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface DescriptionListProps extends ComponentProps<"dl"> {
  /** customのときは、DescriptionListItemのmarkerに番号などを渡す */
  marker?: "bullet" | "custom";
}

export function DescriptionList({ marker, className, ...rest }: DescriptionListProps) {
  return <dl {...rest} className={cx("dads-description-list", className)} data-marker={marker} />;
}
