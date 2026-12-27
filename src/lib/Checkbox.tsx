"use client";

import { type ComponentProps, useLayoutEffect, useRef } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useMergedRef } from "./internal/hooks.js";

export interface CheckboxProps extends Omit<ComponentProps<"input">, "size" | "type"> {
  /** 一部だけ選んでいる状態。付けている間は、checkedより優先して見える */
  indeterminate?: boolean;
  size?: "lg" | "md" | "sm";
}

/** 中にラベルを書く。書かないときは aria-label を付ける */
export function Checkbox({
  indeterminate = false,
  size = "md",
  className,
  children,
  ref,
  ...rest
}: CheckboxProps) {
  const control = useFormControl();
  const input = useRef<HTMLInputElement>(null);

  // HTMLの属性がないので、描くたびに入れる。押すとブラウザがfalseに戻す
  useLayoutEffect(() => {
    input.current!.indeterminate = indeterminate;
  });

  return (
    <label className={cx("dads-checkbox", className)} data-size={size}>
      <span className="dads-checkbox__checkbox">
        <input
          aria-invalid={control?.invalid || undefined}
          {...rest}
          ref={useMergedRef(input, ref)}
          className="dads-checkbox__input"
          type="checkbox"
        />
      </span>
      {children && <span className="dads-checkbox__label">{children}</span>}
    </label>
  );
}
