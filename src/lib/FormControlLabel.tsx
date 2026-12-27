"use client";

import { type ReactNode, useId } from "react";
import { cx } from "./internal/cx.js";
import { FormControlContext } from "./internal/form-control.js";
import type { ElementProps } from "./internal/types.js";

export interface FormControlLabelProps extends Omit<ElementProps, "ref"> {
  label: string;
  size?: "lg" | "md" | "sm";
  /** ラジオボタンや日付ピッカーなど、入力欄が2つ以上あるときに付ける */
  group?: boolean;
  /** 中の入力欄のid。書かなければ自動で決まる */
  htmlFor?: string;
  requirement?: "required" | "optional";
  /** 「編集不可」など、ラベルの横に出す状態 */
  status?: string;
  support?: string;
  /** エラーの文。入れると、中の入力欄もエラーの表示になる */
  error?: string;
  /** horizontalは、幅48rem以上でラベルを左に置く */
  direction?: "vertical" | "horizontal";
  /** 入力欄 */
  children: ReactNode;
}

export function FormControlLabel({
  label,
  size = "md",
  group = false,
  htmlFor,
  requirement,
  status,
  support,
  error,
  direction = "vertical",
  className,
  "aria-describedby": describedby,
  children,
  ...rest
}: FormControlLabelProps) {
  const uid = useId();
  const inputId = htmlFor ?? `${uid}-control`;
  const labelId = `${uid}-label`;
  const messageIds = cx(error && `${uid}-error`, support && `${uid}-support`);
  const Root = group ? "fieldset" : "div";

  const labelContent = (
    <>
      {label}{" "}
      {requirement && (
        <span
          className="dads-form-control-label__requirement"
          data-required={requirement === "required" ? "true" : undefined}
        >
          {requirement === "required" ? "※必須" : "任意"}
        </span>
      )}{" "}
      {status && <span className="dads-form-control-label__status">{status}</span>}
    </>
  );

  return (
    <Root
      {...rest}
      className={cx("dads-form-control-label", className)}
      data-size={size}
      data-direction={direction === "horizontal" ? "horizontal" : undefined}
      aria-describedby={group ? cx(messageIds, describedby) : describedby}
    >
      {group ? (
        <legend className="dads-form-control-label__legend">
          <span id={labelId} className="dads-form-control-label__label">
            {labelContent}
          </span>
        </legend>
      ) : (
        <label id={labelId} className="dads-form-control-label__label" htmlFor={inputId}>
          {labelContent}
        </label>
      )}
      {support && (
        <p id={`${uid}-support`} className="dads-form-control-label__support-text">
          {support}
        </p>
      )}
      <div className="dads-form-control-label__field">
        <FormControlContext
          value={{
            id: group ? undefined : inputId,
            describedby: group ? undefined : messageIds,
            labelId,
            name: `${uid}-name`,
            invalid: Boolean(error),
          }}
        >
          {children}
        </FormControlContext>
        {error && (
          <p id={`${uid}-error`} className="dads-form-control-label__error-text">
            {error}
          </p>
        )}
      </div>
    </Root>
  );
}
