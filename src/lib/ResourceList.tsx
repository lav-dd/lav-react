import { type ComponentProps, type ReactNode, useId } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export interface ResourceListProps
  extends
    Omit<ComponentProps<"div">, "onChange" | "children">,
    Pick<
      ComponentProps<"input">,
      "checked" | "defaultChecked" | "onChange" | "name" | "value" | "disabled"
    > {
  heading: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  appearance?: "list" | "frame";
  href?: string;
  /** 選べる行にする。checkedやonChangeは、この入力欄に付く */
  select?: "checkbox" | "radio";
  /** 行全体を押せるようにする。falseにすると、押せるのは見出しだけになる */
  whole?: boolean;
  /** 見出しの上の小さい文字 */
  label?: string;
  /** 見出しの下の補足 */
  support?: string;
  /** 右端の補足 */
  sub?: string;
  icon?: ReactNode;
  /** 行の右に置くボタン。buttonに dads-resource-list__action-button を付ける */
  action?: ReactNode;
}

export function ResourceList({
  heading,
  headingLevel = 3,
  appearance = "frame",
  href,
  select,
  checked,
  defaultChecked,
  onChange,
  name,
  value,
  disabled,
  whole = true,
  label,
  support,
  sub,
  icon,
  action,
  className,
  ...rest
}: ResourceListProps) {
  const inputId = useId();
  const Heading = `h${headingLevel}` as const;

  const body = (
    <>
      {select && (
        <span className={`dads-${select}`} data-size="md">
          <span className={`dads-${select}__${select}`}>
            <input
              id={inputId}
              className={`dads-${select}__input`}
              type={select}
              {...{ checked, defaultChecked, onChange, name, value, disabled }}
            />
          </span>
        </span>
      )}
      {icon}
      <div className="dads-resource-list__contents">
        <Heading className="dads-resource-list__title">
          {select ? (
            <label htmlFor={inputId}>{heading}</label>
          ) : href !== undefined && !whole ? (
            <Anchor href={href}>{heading}</Anchor>
          ) : (
            heading
          )}
        </Heading>
        {label && (
          <div className="dads-resource-list__label">
            <p>{label}</p>
          </div>
        )}
        {support && (
          <div className="dads-resource-list__support">
            <p>{support}</p>
          </div>
        )}
      </div>
      {sub && (
        <div className="dads-resource-list__sub">
          <p>{sub}</p>
        </div>
      )}
    </>
  );

  return (
    <div
      {...rest}
      className={cx("dads-resource-list", className)}
      data-style={appearance}
      data-interaction={select && whole ? "whole" : undefined}
    >
      {href !== undefined && whole && !select ? (
        <Anchor className="dads-resource-list__body" href={href}>
          {body}
        </Anchor>
      ) : (
        <div className="dads-resource-list__body">{body}</div>
      )}
      {action && <div className="dads-resource-list__action">{action}</div>}
    </div>
  );
}
