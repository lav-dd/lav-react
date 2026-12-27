import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";

export interface NoticeBlockProps extends Omit<ComponentProps<"div">, "color"> {
  appearance?: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
  /** light-blueは、lavでは紫になる */
  color?: "gray" | "light-blue";
  heading?: string;
  /** 書かなければ、headingは見出しではなくただの文字になる */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function NoticeBlock({
  appearance = "fill-solid",
  color = "light-blue",
  heading,
  headingLevel,
  className,
  children,
  ...rest
}: NoticeBlockProps) {
  const Heading = headingLevel ? (`h${headingLevel}` as const) : "div";

  return (
    <div
      role="note"
      {...rest}
      className={cx("dads-notice-block", className)}
      data-style={appearance}
      data-color={color}
    >
      {heading && <Heading className="dads-notice-block__header">{heading}</Heading>}
      <div className="dads-notice-block__body">{children}</div>
    </div>
  );
}
