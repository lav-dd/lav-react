"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar } from "./Calendar.js";
import { cx } from "./internal/cx.js";
import { formatDate, parseDate } from "./internal/date.js";
import { useFormControl } from "./internal/form-control.js";
import { useControllable, useLatest } from "./internal/hooks.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

export interface DatePickerProps extends ElementProps {
  /**
   * 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字。
   * 渡したら、onValueChange で受け取った値を入れ直す
   */
  value?: string;
  /** valueを渡さないときの、最初の日付 */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 何か入力されているのに日付として正しくないとき、trueで呼ぶ。直るとfalseで呼ぶ */
  onInvalidChange?: (invalid: boolean) => void;
  /** consolidatedは年月日を1つの枠にまとめ、separatedは3つに分ける */
  variant?: "consolidated" | "separated";
  size?: "lg" | "md" | "sm";
  /** カレンダーから選ぶボタンを付ける */
  calendar?: boolean;
  /** カレンダーで選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
  min?: string;
  /** カレンダーで選べる最後の日。YYYY-MM-DD */
  max?: string;
  /** 付けると、フォームからvalueを送る */
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
}

const load = elementScripts(() =>
  Promise.all([
    import("lav-css/components/date-picker.js"),
    import("lav-css/components/date-picker-motion.js"),
  ]),
);

const fields = [
  { name: "year", label: "年", hook: { "data-js-year-input": "" } },
  { name: "month", label: "月", hook: { "data-js-month-input": "" } },
  { name: "day", label: "日", hook: { "data-js-day-input": "" } },
];

const split = (value: string) => (parseDate(value) ? value.split("-") : ["", "", ""]);
const join = (parts: string[]) => formatDate(parseDate(parts.map((text) => text.trim()).join("-")));

export function DatePicker({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onInvalidChange,
  variant = "consolidated",
  size = "md",
  calendar = true,
  min,
  max,
  name,
  disabled = false,
  readOnly = false,
  className,
  "aria-describedby": describedby,
  "aria-invalid": ariaInvalid,
  ...rest
}: DatePickerProps) {
  const control = useFormControl();
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
  const [parts, setParts] = useState(() => split(value));
  const [lastValue, setLastValue] = useState(value);
  useScripts(load);

  // 入力した結果ではなく、使う側がvalueを変えたときは、入力欄を合わせる
  if (value !== lastValue) {
    setLastValue(value);
    if (value !== join(parts)) setParts(split(value));
  }

  const isInvalid = join(parts) === "" && parts.some((text) => text.trim() !== "");
  const wasInvalid = useRef(false);
  const latestOnInvalidChange = useLatest(onInvalidChange);
  useEffect(() => {
    if (isInvalid === wasInvalid.current) return;
    wasInvalid.current = isInvalid;
    latestOnInvalidChange.current?.(isInvalid);
  }, [isInvalid, latestOnInvalidChange]);

  const update = (next: string[]) => {
    setParts(next);
    setValue(join(next));
  };

  const hasError = control?.invalid || ariaInvalid === true || ariaInvalid === "true";
  const part = variant === "separated" ? "separated-" : "";

  return (
    <dads-date-picker
      // date-picker.js は、つながったときの形に合わせて動くので、形が変わったら作り直す
      key={`${variant}/${calendar}`}
      {...rest}
      className={cx("dads-date-picker", className)}
      data-type={variant}
      ondate-selected={({ detail }: CustomEvent<{ date: Date | null }>) =>
        update(split(formatDate(detail.date)))
      }
    >
      <div className="dads-date-picker__controls" data-size={size}>
        <div
          className={`dads-date-picker__${part}inputs`}
          data-error={hasError ? "" : undefined}
          data-disabled={disabled ? "" : undefined}
          data-readonly={readOnly ? "" : undefined}
        >
          {fields.map((field, index) => (
            <label key={field.name} className={`dads-date-picker__${part}${field.name}`}>
              <span className={`dads-date-picker__${part}label`}>{field.label}</span>
              <input
                {...field.hook}
                className={`dads-date-picker__${part}input`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]+"
                autoComplete="off"
                value={parts[index]}
                onChange={(event) => update(parts.with(index, event.currentTarget.value))}
                disabled={disabled}
                readOnly={readOnly}
                aria-invalid={hasError || undefined}
                aria-describedby={cx(control?.describedby, describedby)}
              />
            </label>
          ))}
        </div>
        {calendar && (
          <>
            <button
              className="dads-date-picker__calendar-button"
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              disabled={disabled || readOnly}
              data-js-calendar-button
            >
              <svg
                className="dads-date-picker__calendar-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                role="img"
                aria-label="カレンダー"
              >
                <rect x="5" y="10" width="14" height="10" fill="Canvas" />
                <path
                  d="M9 16.5C7.62 16.5 6.5 15.38 6.5 14C6.5 12.62 7.62 11.5 9 11.5C10.38 11.5 11.5 12.62 11.5 14C11.5 15.38 10.38 16.5 9 16.5ZM5 22C3.9 22 3 21.09 3 20V6C3 4.91 3.91 4 5 4H6V2H8V4H16V2H18V4H19C20.09 4 21 4.91 21 6V20C21 21.09 20.09 22 19 22H5ZM5 20H19V10H5V20Z"
                  fill="currentcolor"
                />
              </svg>
              <svg
                className="dads-date-picker__calendar-chevron"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 17.1L3 8L4 7L12 15L20 7L21 8L12 17.1Z" fill="currentcolor" />
              </svg>
            </button>
            <div
              className="dads-date-picker__calendar-popover"
              role="dialog"
              aria-label="カレンダー"
              aria-modal="true"
              data-js-calendar-popover
              style={{ display: "none" }}
            >
              <div className="dads-date-picker__backdrop" data-js-backdrop />
              <Calendar min={min} max={max} data-js-calendar />
            </div>
          </>
        )}
      </div>
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
    </dads-date-picker>
  );
}
