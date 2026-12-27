import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { NewTabIcon } from "./internal/icons.js";
import { Anchor } from "./LinkProvider.js";

export interface EmergencyBannerProps extends ComponentProps<"article"> {
  heading: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 更新日時として見せる文字 */
  timestamp?: string;
  /** 更新日時の機械用の形。2026-12-24T06:00:00+09:00 など */
  dateTime?: string;
  /** 詳しいページへのリンク */
  link?: { href: string; label: string; target?: "_blank" };
}

export function EmergencyBanner({
  heading,
  headingLevel = 2,
  timestamp,
  dateTime,
  link,
  className,
  children,
  ...rest
}: EmergencyBannerProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <article {...rest} className={cx("dads-emergency-banner", className)}>
      <header className="dads-emergency-banner__header">
        <Heading className="dads-emergency-banner__heading">{heading}</Heading>
        {timestamp && (
          <time className="dads-emergency-banner__timestamp" dateTime={dateTime}>
            {timestamp}
          </time>
        )}
      </header>
      <div className="dads-emergency-banner__body">{children}</div>
      {link && (
        <div className="dads-emergency-banner__action">
          <Anchor className="dads-emergency-banner__button" href={link.href} target={link.target}>
            {link.label}{" "}
            {link.target === "_blank" && (
              <span className="dads-emergency-banner__button-icon">
                <NewTabIcon className="dads-emergency-banner__button-icon-glyph" />
              </span>
            )}
          </Anchor>
        </div>
      )}
    </article>
  );
}
