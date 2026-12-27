import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export type BlockquoteProps = ComponentProps<"blockquote">;

export function Blockquote({ className, ...rest }: BlockquoteProps) {
  return <blockquote {...rest} className={cx("dads-blockquote", className)} />;
}
