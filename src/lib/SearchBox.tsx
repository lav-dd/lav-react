"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "./Button.js";
import { Disclosure } from "./Disclosure.js";
import { cx } from "./internal/cx.js";
import { useControllable } from "./internal/hooks.js";
import { ChevronIcon, SearchIcon } from "./internal/icons.js";

export interface SearchBoxProps extends Omit<
  ComponentProps<"input">,
  "size" | "type" | "children"
> {
  size?: "lg" | "md" | "sm";
  /** 読み上げに使う、入力欄の名前 */
  label?: string;
  buttonLabel?: string;
  /** 検索対象の選択肢。入れると、入力欄の左に選択欄が付く */
  scopes?: readonly { value: string; label: string }[];
  /** 選んでいる検索対象。渡したら、onScopeChange で受け取った値を入れ直す */
  scope?: string;
  /** scopeを渡さないときの、最初の検索対象。書かなければscopesの1つ目 */
  defaultScope?: string;
  onScopeChange?: (scope: string) => void;
  scopeLabel?: string;
  scopeName?: string;
  /** 詳細検索の中身。検索ボタンは自動で付く */
  detail?: ReactNode;
  detailLabel?: string;
  detailOpen?: boolean;
  defaultDetailOpen?: boolean;
  onDetailOpenChange?: (open: boolean) => void;
}

/** valueやonChangeなどは、入力欄に付く */
export function SearchBox({
  size = "lg",
  label = "検索",
  buttonLabel = "検索",
  scopes,
  scope: scopeProp,
  defaultScope = scopes?.[0]?.value ?? "",
  onScopeChange,
  scopeLabel = "検索対象",
  scopeName,
  detail,
  detailLabel = "詳細検索",
  detailOpen,
  defaultDetailOpen,
  onDetailOpenChange,
  className,
  ...rest
}: SearchBoxProps) {
  const [scope, setScope] = useControllable(scopeProp, defaultScope, onScopeChange);
  const submit = (
    <Button type="submit" size={size}>
      {buttonLabel}
    </Button>
  );

  return (
    <div className={cx("dads-search-box", className)} data-size={size}>
      <div className="dads-search-box__fields">
        {scopes && (
          <label className="dads-search-box__select">
            <span>{scopeLabel}</span>
            <select
              name={scopeName}
              autoComplete="off"
              disabled={rest.disabled}
              value={scope}
              onChange={(event) => setScope(event.currentTarget.value)}
            >
              {scopes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronIcon />
          </label>
        )}
        <label className="dads-search-box__input">
          <SearchIcon />
          <span className="dads-u-visually-hidden">{label}</span>
          <input autoComplete="off" {...rest} type="search" />
        </label>
      </div>
      {detail && (
        <Disclosure
          className="dads-search-box__detail"
          summary={detailLabel}
          open={detailOpen}
          defaultOpen={defaultDetailOpen}
          onOpenChange={onDetailOpenChange}
        >
          {detail}
          <div className="dads-search-box__detail-actions" style={{ marginTop: "1.5rem" }}>
            {submit}
          </div>
        </Disclosure>
      )}
      {submit}
    </div>
  );
}
