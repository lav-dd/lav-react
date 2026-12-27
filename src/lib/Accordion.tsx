"use client";

import { useId } from "react";
import { cx } from "./internal/cx.js";
import { Details, type DetailsProps } from "./internal/Details.js";
import { BackLinkIcon } from "./internal/icons.js";

export interface AccordionProps extends DetailsProps {
  heading: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 中身の最後に「先頭に戻る」リンクを付ける */
  backLink?: boolean;
}

export function Accordion({
  heading,
  headingLevel = 3,
  backLink = false,
  className,
  children,
  ...rest
}: AccordionProps) {
  const summaryId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <Details {...rest} className={cx("dads-accordion", className)}>
      <summary id={summaryId} className="dads-accordion__summary">
        <span className="dads-accordion__icon">
          <svg
            className="dads-accordion__icon-svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M3.3 7.3L12 16L20.7 7.3" fill="none" stroke="currentcolor" strokeWidth="2" />
          </svg>
        </span>
        <Heading>{heading}</Heading>
      </summary>
      <div className="dads-accordion__content">
        {backLink ? (
          <>
            <div style={{ marginBottom: "1lh" }}>{children}</div>
            <a className="dads-accordion__back-link" href={`#${summaryId}`}>
              <BackLinkIcon className="dads-accordion__back-link-icon" />「{heading}」の先頭に戻る
            </a>
          </>
        ) : (
          children
        )}
      </div>
    </Details>
  );
}
