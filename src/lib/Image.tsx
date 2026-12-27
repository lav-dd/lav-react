import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface ImageProps extends ComponentProps<"img"> {
  src: string;
  alt: string;
  href?: string;
  bordered?: boolean;
  fullWidth?: boolean;
  caption?: string;
  /** キャプションの枠 */
  captionAppearance?: "dashed" | "solid";
}

export function Image({
  href,
  bordered = false,
  fullWidth = false,
  caption,
  captionAppearance,
  className,
  ...rest
}: ImageProps) {
  const area = {
    className: "dads-image__image-area",
    "data-bordered": bordered ? "" : undefined,
    children: <img {...rest} className="dads-image__img" />,
  };

  return (
    <figure className={cx("dads-image", className)} data-full-width={fullWidth ? "" : undefined}>
      {href === undefined ? <div {...area} /> : <Anchor {...area} href={href} />}
      {caption && (
        <figcaption className="dads-image__caption" data-style={captionAppearance}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
