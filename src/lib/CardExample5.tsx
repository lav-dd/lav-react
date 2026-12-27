import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface CardExample5Props extends ComponentProps<"div"> {
  href: string;
  heading: string;
  headingLevel?: 2 | 3 | 4;
  image: ComponentProps<"img"> & { src: string; alt: string };
  month: number;
  day: number;
  label?: string;
  /** 下に並べるボタン。1つずつ li で囲む */
  actions?: ReactNode;
}

/** 絵の上に日付が載るカード */
export function CardExample5({
  href,
  heading,
  headingLevel = 2,
  image,
  month,
  day,
  label,
  actions,
  className,
  children,
  ...rest
}: CardExample5Props) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...rest} className={cx("dads-card-example-5", className)}>
      <Anchor className="dads-card-example-5__link" href={href}>
        <Heading className="dads-card-example-5__heading">
          <img {...image} className="dads-card-example-5__image-img" />
          <span className="dads-card-example-5__image-label">
            <span className="dads-card-example-5__month">{month}月</span>
            <span className="dads-card-example-5__date">
              {day}
              <span className="dads-u-visually-hidden">日</span>
            </span>
          </span>
          {label && <span className="dads-card-example-5__label">{label}</span>}
          <b className="dads-card-example-5__title">{heading}</b>
        </Heading>
      </Anchor>
      <div className="dads-card-example-5__sub">
        <div className="dads-card-example-5__contents">{children}</div>
        {actions && <ul className="dads-card-example-5__actions">{actions}</ul>}
      </div>
    </div>
  );
}
