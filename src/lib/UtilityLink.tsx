import type { ComponentProps, ReactNode } from "react";
import { cx } from "./internal/cx.js";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";

export interface UtilityLinkProps extends ComponentProps<"a"> {
  href: string;
  /** 文字の前のアイコン。svgに dads-utility-link__lead-icon を付ける */
  icon?: ReactNode;
}

export function UtilityLink({ icon, className, children, ...rest }: UtilityLinkProps) {
  return (
    <Anchor {...rest} className={cx("dads-utility-link", className)}>
      {icon} <span className="dads-utility-link__label">{children}</span>{" "}
      {rest.target === "_blank" && <NewTabIcon className="dads-utility-link__tail-icon" />}
    </Anchor>
  );
}
