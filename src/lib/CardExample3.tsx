import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface CardExample3Props extends ComponentProps<"div"> {
  href: string;
  heading: string;
  headingLevel?: 2 | 3 | 4;
  label?: string;
  avatar?: ComponentProps<"img"> & { src: string; alt: string };
  image?: ComponentProps<"img"> & { src: string; alt: string };
  /** 下に並べるボタン。1つずつ li で囲む */
  actions?: ReactNode;
}

/** 見出しがリンクのカード。著者のアイコンを付けられる */
export function CardExample3({
  href,
  heading,
  headingLevel = 2,
  label,
  avatar,
  image,
  actions,
  className,
  children,
  ...rest
}: CardExample3Props) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...rest} className={cx("dads-card-example-3", className)}>
      <div className="dads-card-example-3__main">
        <div className="dads-card-example-3__main-header">
          <div className="dads-card-example-3__heading">
            <Heading className="dads-card-example-3__title">
              <Anchor className="dads-link" href={href}>
                {heading}
              </Anchor>
            </Heading>
            {label && <span className="dads-card-example-3__label">{label}</span>}
          </div>
          {avatar && (
            <img width="64" height="64" {...avatar} className="dads-card-example-3__avatar" />
          )}
        </div>
        <div className="dads-card-example-3__contents">
          <p>{children}</p>
        </div>
      </div>
      {(image || actions) && (
        <div className="dads-card-example-3__sub">
          {image && (
            <div className="dads-card-example-3__contents">
              <p>
                <img {...image} />
              </p>
            </div>
          )}
          {actions && <ul className="dads-card-example-3__actions">{actions}</ul>}
        </div>
      )}
    </div>
  );
}
