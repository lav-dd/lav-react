import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";

export interface LinkProps extends ComponentProps<"a"> {
  href: string;
}

export function Link({ className, children, ...rest }: LinkProps) {
  return (
    <Anchor {...rest} className={cx("dads-link", className)}>
      {children}
      {rest.target === "_blank" && <NewTabIcon className="dads-link__icon" />}
    </Anchor>
  );
}
