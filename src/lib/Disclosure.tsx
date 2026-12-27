"use client";

import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Details, type DetailsProps } from "./internal/Details.js";
import { BackLinkIcon, DisclosureIcon } from "./internal/icons.js";

export interface DisclosureProps extends DetailsProps {
  /** 押すと開閉する行の文字 */
  summary: string;
  /** 中身の最後に「先頭に戻る」リンクを付ける */
  backLink?: boolean;
}

export function Disclosure({
  summary,
  backLink = false,
  className,
  children,
  ...rest
}: DisclosureProps) {
  const summaryId = useId();

  return (
    <Details {...rest} className={cx("dads-disclosure", className)}>
      <summary id={summaryId} className="dads-disclosure__summary">
        <DisclosureIcon />
        {summary}
      </summary>
      <div className="dads-disclosure__content">
        {backLink ? (
          <>
            <div style={{ marginBottom: "1lh" }}>{children}</div>
            <a className="dads-disclosure__back-link" href={`#${summaryId}`}>
              <BackLinkIcon className="dads-disclosure__back-link-icon" />「{summary}」の先頭に戻る
            </a>
          </>
        ) : (
          children
        )}
      </div>
    </Details>
  );
}
