import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";

export interface DescriptionListItemProps extends ComponentProps<"div"> {
  term: string;
  /** 項目名の前に置く番号かアイコン */
  marker?: ReactNode;
}

export function DescriptionListItem({
  term,
  marker,
  className,
  children,
  ...rest
}: DescriptionListItemProps) {
  return (
    <div {...rest} className={cx("dads-description-list__item", className)}>
      <dt>
        {marker && <span>{marker}</span>}
        {term}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
