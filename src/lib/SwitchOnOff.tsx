"use client";

import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useControllable } from "./internal/hooks.js";

export interface SwitchOnOffProps extends Omit<
  ComponentProps<"button">,
  "type" | "value" | "role" | "children"
> {
  /** オンか。渡したら、onCheckedChange で受け取った値を入れ直す */
  checked?: boolean;
  /** checkedを渡さないときの、最初の状態 */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** nameを付けると、オンのときにフォームから送る値。初期値は on */
  value?: string;
}

export function SwitchOnOff({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  name,
  value = "on",
  className,
  onClick,
  "aria-describedby": describedby,
  ...rest
}: SwitchOnOffProps) {
  const control = useFormControl();
  const [checked, setChecked] = useControllable(checkedProp, defaultChecked, onCheckedChange);

  return (
    <span className={cx("dads-switch-on-off", className)}>
      <button
        id={control?.id}
        {...rest}
        className="dads-switch-on-off__button"
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={cx(control?.describedby, describedby)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          if (event.currentTarget.getAttribute("aria-disabled") === "true") return;
          setChecked(!checked);
        }}
      >
        <svg
          className="dads-switch-on-off__track"
          viewBox="0 0 56 36"
          width="56"
          height="36"
          aria-hidden="true"
        >
          <rect
            className="dads-switch-on-off__rail"
            x="1"
            y="1"
            width="54"
            height="34"
            rx="17"
            strokeWidth="2"
          />
          <g className="dads-switch-on-off__thumb">
            <circle cx="18" cy="18" r="12" fill="currentcolor" />
            <path
              className="dads-switch-on-off__icon"
              d="M16.4 22.3l-4.1-4.1 1.2-1.3 2.9 2.9 6-6.1 1.3 1.2z"
            />
          </g>
        </svg>
      </button>
      {name && checked && (
        <input type="hidden" name={name} value={value} disabled={rest.disabled} />
      )}
    </span>
  );
}
