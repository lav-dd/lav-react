"use client";

import { useEffect, useMemo, useRef } from "react";
import { Button } from "./Button.js";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useControllable, useFormReset, useLatest, useMergedRef } from "./internal/hooks.js";
import { ChevronIcon, SearchIcon } from "./internal/icons.js";
import { elementScripts, useScripts } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

export interface ComboboxOption {
  value: string;
  label: string;
  /** ラベルの下に出す補足 */
  subLabel?: string;
  /** 並び替えと検索に使う読みがな */
  sortKey?: string;
  disabled?: boolean;
}

export interface ComboboxGroup {
  group: string;
  items: readonly ComboboxOption[];
  disabled?: boolean;
}

type Options = readonly (ComboboxOption | ComboboxGroup)[];

interface ComboboxElement extends HTMLElement {
  name: string;
  setOptions(options: Options): void;
  formStateRestoreCallback(state: string | FormData): void;
}

export type ComboboxSelectProps = {
  options: Options;
  size?: "lg" | "md" | "sm";
  placeholder?: string;
  /** 選択解除、並び替え、選択済みのみ表示の3つを、選択肢の上に付ける */
  controls?: boolean;
  name?: string;
  form?: string;
  required?: boolean;
  disabled?: boolean;
} & (
  | {
      multiple?: false;
      /** 選んだ項目のvalue。選んでいなければ空文字。渡したら、onValueChange で受け取った値を入れ直す */
      value?: string;
      /** valueを渡さないときの、最初の値 */
      defaultValue?: string;
      onValueChange?: (value: string) => void;
    }
  | {
      multiple: true;
      /** 選んだ項目のvalueの配列。渡したら、onValueChange で受け取った値を入れ直す */
      value?: readonly string[];
      /** valueを渡さないときの、最初の値 */
      defaultValue?: readonly string[];
      onValueChange?: (value: string[]) => void;
    }
) &
  Omit<ElementProps, "onChange">;

const load = elementScripts(() => import("lav-css/components/combobox-select.js"));

const toArray = (value: string | readonly string[] | undefined) =>
  typeof value === "string" ? (value === "" ? [] : [value]) : value;

// 要素は選んだ値を返さないので、一覧の印から読む
const readSelected = (element: HTMLElement) =>
  [...element.querySelectorAll<HTMLElement>('[data-js-listbox] > [aria-selected="true"]')].map(
    (option) => option.dataset.value ?? "",
  );

const isSame = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((item) => b.includes(item));

// Reactは <template> の中身を content に入れないので、HTMLで渡す
const optionTemplate = {
  __html:
    '<div class="dads-combobox-select__option" role="option" aria-selected="false" tabindex="-1"><span class="dads-combobox-select__option-text"><span class="dads-combobox-select__option-label" data-slot="label"></span><span class="dads-combobox-select__option-sub-label" data-slot="subLabel"></span></span><span class="dads-combobox-select__check-state" data-slot="checkState"></span></div>',
};
const checkTemplate = {
  __html:
    '<span class="dads-combobox-select__option-check"><svg width="20" height="20" viewBox="0 0 14 14" fill="currentcolor" aria-hidden="true"><path d="M5.6 11.2L12.65 4.15L11.25 2.75L5.6 8.4L2.75 5.55L1.35 6.95L5.6 11.2Z"></path></svg></span>',
};
const groupIconTemplate = {
  __html:
    '<svg class="dads-combobox-select__group-child-icon" width="12" height="26" viewBox="0 0 12 26" fill="none" stroke="currentcolor" stroke-width="1" aria-hidden="true"><path d="M1.5 0.5v14h10"></path></svg>',
};

const renderOption = ({ value, label, disabled }: ComboboxOption) => (
  <option key={value} value={value} disabled={disabled}>
    {label}
  </option>
);

export function ComboboxSelect({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  multiple = false,
  size = "md",
  placeholder = "選択してください",
  controls = false,
  name,
  required = false,
  disabled = false,
  id,
  className,
  "aria-label": label,
  "aria-labelledby": labelledby,
  "aria-describedby": describedby,
  "aria-invalid": invalid,
  ref,
  ...rest
}: ComboboxSelectProps) {
  const control = useFormControl();
  const combobox = useRef<ComboboxElement>(null);
  const isReady = useScripts(load);

  const [selected, setSelected, revision] = useControllable<readonly string[]>(
    toArray(valueProp),
    toArray(defaultValue) ?? [],
    (values) =>
      multiple
        ? (onValueChange as ((value: string[]) => void) | undefined)?.([...values])
        : (onValueChange as ((value: string) => void) | undefined)?.(values[0] ?? ""),
  );
  const latestSelected = useLatest(selected);
  const receive = (values: string[]) => {
    // 中身が同じなら、呼び出す側に知らせない
    const { current } = latestSelected;
    setSelected(isSame(values, current) ? current : values);
  };

  // 描くたびに新しい配列を渡されても、中身が同じなら作り直さない
  const optionsKey = JSON.stringify(options);
  const entries = useMemo<Options>(() => JSON.parse(optionsKey), [optionsKey]);
  // combobox-select.js は、つながったときの形に合わせて動くので、形が変わったら作り直す
  const shape = `${multiple}/${controls}`;

  useEffect(() => {
    if (!isReady) return;
    const select = (option: ComboboxOption) => ({
      ...option,
      selected: latestSelected.current.includes(option.value),
    });
    combobox.current!.setOptions(
      entries.map((entry) =>
        "group" in entry ? { ...entry, items: entry.items.map(select) } : select(entry),
      ),
    );
  }, [isReady, shape, entries, latestSelected]);

  useEffect(() => {
    if (!isReady) return;
    const element = combobox.current!;
    if (isSame(readSelected(element), selected)) return;
    // setOptions と違い、フォームをリセットしたときに戻る値を変えない
    if (multiple) {
      const state = new FormData();
      for (const item of selected) state.append(element.name, item);
      element.formStateRestoreCallback(state);
    } else {
      element.formStateRestoreCallback(selected[0] ?? "");
    }
  }, [isReady, shape, entries, selected, multiple, revision]);

  useFormReset(combobox, () => receive(readSelected(combobox.current!)));

  // 元の選択欄にも、置き換わったあとのボタンにも付ける
  const aria = {
    "aria-label": label,
    "aria-labelledby": labelledby,
    "aria-describedby": cx(control?.describedby, describedby),
    "aria-invalid": invalid ?? (control?.invalid || undefined),
  };

  return (
    <dads-combobox-select
      key={shape}
      {...rest}
      ref={useMergedRef(combobox, ref)}
      className={cx("dads-combobox-select", className)}
      name={name ?? ""}
      required={required || undefined}
      disabled={disabled ? "" : undefined}
      data-label-placeholder={placeholder}
      onchange={(event) => {
        // 中の検索欄とチェックボックスのchangeも届くので、要素が出したものだけを使う
        if (event.target === event.currentTarget) receive(readSelected(combobox.current!));
      }}
    >
      <span className="dads-select" data-js-select>
        <span className="dads-select__control">
          <select
            {...aria}
            id={id ?? control?.id}
            className="dads-select__select"
            name={name}
            multiple={multiple}
            required={required}
            disabled={disabled}
            data-size={size}
            defaultValue={multiple ? selected : (selected[0] ?? "")}
            onChange={({ currentTarget }) =>
              receive([...currentTarget.selectedOptions].flatMap((option) => option.value || []))
            }
          >
            {!multiple && <option value="">{placeholder}</option>}
            {entries.map((entry, index) =>
              "group" in entry ? (
                <optgroup key={index} label={entry.group} disabled={entry.disabled}>
                  {entry.items.map(renderOption)}
                </optgroup>
              ) : (
                renderOption(entry)
              ),
            )}
          </select>
          <ChevronIcon className="dads-select__chevron" />
        </span>
      </span>
      <button
        {...aria}
        className="dads-combobox-select__trigger"
        type="button"
        data-size={size}
        data-js-trigger
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded="false"
      >
        <span className="dads-combobox-select__opener" aria-hidden="true">
          <ChevronIcon size={20} />
        </span>
      </button>
      <div
        className="dads-combobox-select__picker"
        data-size={size}
        data-js-picker
        role="dialog"
        aria-label="選択"
        popover="auto"
      >
        <span
          className="dads-u-visually-hidden"
          aria-live="polite"
          data-js-search-results-announcer
        />
        <div className="dads-combobox-select__search">
          <div className="dads-input-text">
            <span hidden data-js-search-label>
              検索
            </span>
            <SearchIcon />
            {/* aria-controls は combobox-select.js が付ける */}
            <input
              className="dads-input-text__input"
              type="text"
              data-size={size}
              data-js-search-input
              role="combobox"
              aria-expanded="true"
              aria-autocomplete="list"
              autoComplete="off"
            />
          </div>
        </div>
        {controls && (
          <div className="dads-combobox-select__controls">
            <Button variant="text" data-js-clear-button>
              選択解除
            </Button>
            <Button
              className="dads-combobox-select__sort-button"
              variant="text"
              data-js-sort-button
              data-sort="none"
            >
              <svg
                className="dads-button__icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                role="img"
                aria-label="現在：なし"
              >
                <path
                  className="dads-combobox-select__sort-icon-none"
                  d="M17 18.11L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM8 5.88L12.27 10L13 9.3L7.5 4L2 9.3L2.73 10L7 5.88V20H8V5.88Z"
                />
                <path
                  className="dads-combobox-select__sort-icon-asc"
                  d="M17 18.12L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM14 8.92L11.73 11L9 8.52V20H6V8.52L3.27 11L1 8.93L7.5 3L14 8.93Z"
                />
                <path
                  className="dads-combobox-select__sort-icon-desc"
                  d="M7 5.88L2.73 10L2 9.3L7.5 4L13 9.3L12.27 10L8 5.88V20H7V5.88ZM10 15.08L12.27 13L15 15.48V4H18V15.48L20.73 13L23 15.07L16.5 21L10 15.07Z"
                />
              </svg>
              並び替え
            </Button>
            <label className="dads-checkbox dads-combobox-select__selection-filter" data-size="sm">
              <span className="dads-checkbox__checkbox">
                <input className="dads-checkbox__input" type="checkbox" data-js-selection-filter />
              </span>
              <span className="dads-checkbox__label">選択済みのみ表示</span>
            </label>
          </div>
        )}
        <div
          className="dads-combobox-select__listbox"
          role="listbox"
          aria-label="候補"
          tabIndex={0}
          data-js-listbox
        />
      </div>
      <template data-js-option-template dangerouslySetInnerHTML={optionTemplate} />
      <template data-js-option-check-template dangerouslySetInnerHTML={checkTemplate} />
      <template data-js-group-child-icon-template dangerouslySetInnerHTML={groupIconTemplate} />
    </dads-combobox-select>
  );
}
