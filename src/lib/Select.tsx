"use client";

import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { ChevronIcon } from "./internal/icons.js";

export interface SelectProps extends Omit<ComponentProps<"select">, "size" | "multiple"> {
  size?: "lg" | "md" | "sm";
}

/** 中にoptionを並べる */
export function Select({
  size = "md",
  className,
  "aria-describedby": describedby,
  ...rest
}: SelectProps) {
  const control = useFormControl();

  return (
    <span className={cx("dads-select", className)}>
      <span className="dads-select__control">
        <select
          id={control?.id}
          aria-invalid={control?.invalid || undefined}
          {...rest}
          className="dads-select__select"
          data-size={size}
          aria-describedby={cx(control?.describedby, describedby)}
        />
        <ChevronIcon className="dads-select__chevron" />
      </span>
    </span>
  );
}
