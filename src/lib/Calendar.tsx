"use client";

import { useEffect, useRef } from "react";
import { Button } from "./Button.js";
import { cx } from "./internal/cx.js";
import { formatDate, parseDate } from "./internal/date.js";
import { useControllable, useMergedRef } from "./internal/hooks.js";
import { ChevronIcon, NextIcon, PreviousIcon } from "./internal/icons.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

interface CalendarElement extends HTMLElement {
  setSelectedDate(date: Date | null): void;
  setDisplayMonth(year: number, month: number): void;
}

export interface CalendarProps extends ElementProps {
  /**
   * 選んだ日付。YYYY-MM-DD。選んでいなければ空文字。
   * 渡したら、onValueChange で受け取った値を入れ直す
   */
  value?: string;
  /** valueを渡さないときの、最初の日付 */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
  min?: string;
  /** 選べる最後の日。YYYY-MM-DD */
  max?: string;
}

const load = elementScripts(() =>
  Promise.all([
    import("lav-css/components/calendar.js"),
    import("lav-css/components/calendar-motion.js"),
  ]),
);

// Reactは <template> の中身を content に入れないので、HTMLで渡す
const cellTemplate = {
  __html:
    '<td class="dads-calendar__data-cell" role="gridcell"><button class="dads-calendar__date" type="button" data-js-date-button></button></td>',
};

export function Calendar({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  min,
  max,
  className,
  ref,
  ...rest
}: CalendarProps) {
  const [value, setValue, revision] = useControllable(valueProp, defaultValue, onValueChange);
  const calendar = useRef<CalendarElement>(null);
  const isReady = useScripts(load);
  const shown = useRef("");

  useEffect(() => {
    // minとmaxが変わると、カレンダーは今日の月に戻る。選んだ日付の月を開き直す
    const next = `${value}/${min}/${max}`;
    if (!isReady || next === shown.current) return;
    shown.current = next;
    const element = calendar.current!;
    const date = parseDate(value);
    element.setSelectedDate(date);
    if (date) element.setDisplayMonth(date.getFullYear(), date.getMonth());
  }, [isReady, value, min, max, revision]);

  return (
    <dads-calendar
      role="application"
      {...rest}
      ref={useMergedRef(calendar, ref)}
      className={cx("dads-calendar", className)}
      min-date={min}
      max-date={max}
      ondate-selected={({ detail }: CustomEvent<{ date: Date | null }>) => {
        const next = formatDate(detail.date);
        shown.current = `${next}/${min}/${max}`;
        setValue(next);
      }}
    >
      {/* 年と月は calendar.js が入れる */}
      <div className="dads-u-visually-hidden">
        <h2 data-js-calendar-heading aria-live="polite" />
      </div>
      <div className="dads-calendar__controls">
        <span className="dads-select">
          <span className="dads-select__control">
            <select
              className="dads-select__select"
              data-size="sm"
              aria-label="年"
              data-js-year-select
            />
            <ChevronIcon className="dads-select__chevron" />
          </span>
        </span>
        <div className="dads-calendar__navigation">
          <Button
            className="dads-calendar__nav-button"
            variant="outline"
            size="sm"
            data-js-prev-month-button
          >
            <PreviousIcon label="前の月" />
          </Button>
          <p className="dads-calendar__current-month" data-js-current-month />
          <Button
            className="dads-calendar__nav-button"
            variant="outline"
            size="sm"
            data-js-next-month-button
          >
            <NextIcon label="次の月" />
          </Button>
        </div>
      </div>
      <table className="dads-calendar__table" role="grid" data-js-calendar-table>
        <thead>
          <tr>
            {["日", "月", "火", "水", "木", "金", "土"].map((day) => (
              <th key={day} className="dads-calendar__header-cell" scope="col">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody data-js-calendar-tbody>
          <template data-js-cell-template dangerouslySetInnerHTML={cellTemplate} />
        </tbody>
      </table>
      <div className="dads-calendar__footer">
        <Button variant="text" size="sm" data-js-delete-button>
          削除
        </Button>
        <Button variant="outline" size="sm" data-js-today-button>
          今日
        </Button>
      </div>
    </dads-calendar>
  );
}
