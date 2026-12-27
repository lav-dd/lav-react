"use client";

import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";

export interface InputTextProps extends Omit<ComponentProps<"input">, "size"> {
  size?: "lg" | "md" | "sm";
}

export function InputText({
  size = "md",
  className,
  "aria-describedby": describedby,
  ...rest
}: InputTextProps) {
  const control = useFormControl();

  return (
    <span className={cx("dads-input-text", className)}>
      <input
        id={control?.id}
        aria-invalid={control?.invalid || undefined}
        {...rest}
        className="dads-input-text__input"
        data-size={size}
        aria-describedby={cx(control?.describedby, describedby)}
      />
    </span>
  );
}
