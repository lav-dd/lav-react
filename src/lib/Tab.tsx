"use client";

import {
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
} from "react";
import { flushSync } from "react-dom";
import { cx } from "./internal/cx.js";
import { useControllable } from "./internal/hooks.js";

export interface TabItem {
  /** この並びの中で重ならない値 */
  id: string;
  label: string;
  /** パネルの中身 */
  content: ReactNode;
}

export interface TabProps extends Omit<ComponentProps<"div">, "children"> {
  /** タブ全体の名前。読み上げに使う */
  label: string;
  /** 並べるタブ */
  tabs: readonly TabItem[];
  /** 選んでいるタブの id。渡したら、onSelectedChange で受け取った値を入れ直す */
  selected?: string;
  /** selectedを渡さないときの、最初のタブ。書かなければ1つ目 */
  defaultSelected?: string;
  onSelectedChange?: (id: string) => void;
  /** タブの位置 */
  position?: "top" | "bottom" | "left" | "right";
  /**
   * タブの間を移るキー。arrowは管理画面などのアプリ、tabは読みもののページに向く。
   * tabでは、切り替えたあとパネルの見出しにフォーカスが移る
   */
  keys?: "arrow" | "tab";
  /** keysがtabのとき、パネルに入る見出しの段階。見出しは読み上げだけに使う */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** keysがarrowのとき、manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
  activation?: "auto" | "manual";
}

export function Tab({
  label,
  tabs,
  selected: selectedProp,
  defaultSelected = "",
  onSelectedChange,
  position = "top",
  keys = "arrow",
  headingLevel = 3,
  activation = "auto",
  className,
  ...rest
}: TabProps) {
  const uid = useId();
  const [selected, setSelected] = useControllable(selectedProp, defaultSelected, onSelectedChange);
  const list = useRef<HTMLDivElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const Heading = `h${headingLevel}` as const;

  // 選んでいたタブがなくなったときは、最初のタブを開く
  const index = Math.max(
    tabs.findIndex((tab) => tab.id === selected),
    0,
  );

  useEffect(() => {
    import("lav-css/components/tab-motion.js");
  }, []);

  const select = (to: number) => {
    if (to !== index) setSelected(tabs[to]!.id);
  };

  const handleLinkClick = (event: MouseEvent, to: number) => {
    event.preventDefault();
    flushSync(() => select(to));
    panels.current!.children[to]?.querySelector<HTMLElement>(":scope > :first-child")?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent, from: number) => {
    const last = tabs.length - 1;
    const to = {
      ArrowLeft: from === 0 ? last : from - 1,
      ArrowUp: from === 0 ? last : from - 1,
      ArrowRight: from === last ? 0 : from + 1,
      ArrowDown: from === last ? 0 : from + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    (list.current!.children[to] as HTMLElement).focus();
    if (activation === "auto") select(to);
  };

  const tabList =
    keys === "tab" ? (
      <ul className="dads-tab__list" aria-label={label}>
        {tabs.map((tab, i) => (
          <li key={tab.id}>
            <a
              className="dads-tab__tab"
              href={`#${uid}-panel-${tab.id}`}
              aria-current={i === index ? "true" : undefined}
              onClick={(event) => handleLinkClick(event, i)}
            >
              <span>{tab.label}</span>
            </a>
          </li>
        ))}
      </ul>
    ) : (
      <div ref={list} className="dads-tab__list" role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            id={`${uid}-tab-${tab.id}`}
            className="dads-tab__tab"
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${uid}-panel-${tab.id}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(event) => handleKeyDown(event, i)}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    );

  return (
    <div {...rest} className={cx("dads-tab", className)} data-position={position}>
      {position !== "bottom" && tabList}
      <div ref={panels} className="dads-tab__panels">
        {tabs.map((tab, i) => (
          <div
            key={tab.id}
            id={`${uid}-panel-${tab.id}`}
            className="dads-tab__panel"
            {...(keys === "arrow" && {
              role: "tabpanel",
              tabIndex: 0,
              "aria-labelledby": `${uid}-tab-${tab.id}`,
            })}
            hidden={i !== index}
          >
            {keys === "tab" && (
              <Heading className="dads-u-visually-hidden" tabIndex={-1}>
                {tab.label}
              </Heading>
            )}
            {tab.content}
          </div>
        ))}
      </div>
      {position === "bottom" && tabList}
    </div>
  );
}
