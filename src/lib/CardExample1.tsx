import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface CardExample1Props extends ComponentProps<"a"> {
  href: string;
  heading: string;
  headingLevel?: 2 | 3 | 4;
  /** 絵の代わりに置くsvg */
  icon?: ReactNode;
}

/** 全体がリンクのカード */
export function CardExample1({
  heading,
  headingLevel = 2,
  icon,
  className,
  children,
  ...rest
}: CardExample1Props) {
  const Heading = `h${headingLevel}` as const;

  return (
    <Anchor {...rest} className={cx("dads-card-example-1", className)}>
      {icon && <div className="dads-card-example-1__image">{icon}</div>}
      <div className="dads-card-example-1__main">
        <Heading>{heading}</Heading>
        <p>{children}</p>
      </div>
    </Anchor>
  );
}
