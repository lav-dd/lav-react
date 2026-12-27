import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface CardExample2Props extends ComponentProps<"div"> {
  heading: string;
  headingLevel?: 2 | 3 | 4;
  image: ComponentProps<"img"> & { src: string; alt: string };
  link?: { href: string; label: string };
  /** 右上に置くボタン */
  menu?: ReactNode;
}

/** 絵が横にあるカード。狭い画面では絵が上になる */
export function CardExample2({
  heading,
  headingLevel = 2,
  image,
  link,
  menu,
  className,
  children,
  ...rest
}: CardExample2Props) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...rest} className={cx("dads-card-example-2", className)}>
      <div className="dads-card-example-2__main">
        <div className="dads-card-example-2__main-header">
          <Heading className="dads-card-example-2__heading">{heading}</Heading>
          {menu && <div className="dads-card-example-2__function">{menu}</div>}
        </div>
        <p className="dads-card-example-2__contents">{children}</p>
        {link && (
          <>
            <div className="dads-card-example-2__divider" />
            <div className="dads-card-example-2__links">
              <Anchor className="dads-card-example-2__learn-more" href={link.href}>
                {link.label}
              </Anchor>
            </div>
          </>
        )}
      </div>
      <div className="dads-card-example-2__image">
        <img {...image} className="dads-card-example-2__image-img" />
      </div>
    </div>
  );
}
