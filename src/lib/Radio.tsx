"use client";

import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";

export interface RadioProps extends Omit<ComponentProps<"input">, "size" | "type"> {
  size?: "lg" | "md" | "sm";
}

/**
 * 中にラベルを書く。書かないときは aria-label を付ける。
 * FormControlLabelのgroupの中では、nameを書かなくても1つのグループになる
 */
export function Radio({ size = "md", className, children, ...rest }: RadioProps) {
  const control = useFormControl();

  return (
    <label className={cx("dads-radio", className)} data-size={size}>
      <span className="dads-radio__radio">
        {/* lav-cssのエラーの見た目は aria-invalid で付く */}
        <input
          name={control?.name}
          aria-invalid={control?.invalid || undefined}
          {...rest}
          className="dads-radio__input"
          type="radio"
        />
      </span>
      {children && <span className="dads-radio__label">{children}</span>}
    </label>
  );
}
