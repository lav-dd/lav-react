import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";

export interface CardExample4Props extends ComponentProps<"div"> {
  heading: string;
  headingLevel?: 2 | 3 | 4;
  /** 右上に置くボタン */
  menu?: ReactNode;
  /** 下に並べるボタン。1つずつ li で囲む */
  actions?: ReactNode;
}

/** メニューとボタンのあるカード */
export function CardExample4({
  heading,
  headingLevel = 2,
  menu,
  actions,
  className,
  children,
  ...rest
}: CardExample4Props) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...rest} className={cx("dads-card-example-4", className)}>
      <Heading className="dads-card-example-4__heading">{heading}</Heading>
      {menu && <div className="dads-card-example-4__function">{menu}</div>}
      <div className="dads-card-example-4__contents">{children}</div>
      {actions && <ul className="dads-card-example-4__actions">{actions}</ul>}
    </div>
  );
}
