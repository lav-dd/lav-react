"use client";

import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { useControllable } from "./internal/hooks.js";

export interface SwitchModeOption<T> {
  value: T;
  label: string;
}

export interface SwitchModeProps<T> extends Omit<
  ComponentProps<"span">,
  "children" | "defaultValue"
> {
  /** 切り替える2つのモード */
  options: readonly [SwitchModeOption<T>, SwitchModeOption<T>];
  /** 選んでいるモード。渡したら、onValueChange で受け取った値を入れ直す */
  value?: T;
  /** valueを渡さないときの、最初のモード。書かなければ1つ目 */
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  disabled?: boolean;
}

export function SwitchMode<T>({
  options: [first, second],
  value: valueProp,
  defaultValue = first.value,
  onValueChange,
  disabled = false,
  className,
  ...rest
}: SwitchModeProps<T>) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);

  const renderOption = (option: SwitchModeOption<T>) => (
    <button
      className="dads-switch-mode__option"
      type="button"
      role="switch"
      aria-checked={option.value === value}
      disabled={disabled}
      // どちらを押しても、もう一方に切り替わる。選んでいるほうを押したときも同じ
      onClick={() => setValue(first.value === value ? second.value : first.value)}
    >
      <span className="dads-switch-mode__label">{option.label}</span>
    </button>
  );

  return (
    <span {...rest} className={cx("dads-switch-mode", className)}>
      {renderOption(first)}
      <svg
        className="dads-switch-mode__control"
        viewBox="0 0 60 28"
        width="60"
        height="28"
        aria-hidden="true"
      >
        <rect
          className="dads-switch-mode__rail"
          x="7"
          y="7"
          width="46"
          height="14"
          rx="7"
          strokeWidth="2"
        />
        <circle className="dads-switch-mode__thumb" cx="14" cy="14" r="13" strokeWidth="2" />
      </svg>
      {renderOption(second)}
    </span>
  );
}
