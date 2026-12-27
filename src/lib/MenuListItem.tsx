"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { type Controllable, useControllable } from "./internal/hooks.js";
import { NewTabIcon } from "./internal/icons.js";
import { MenuListContext } from "./internal/menu-list.js";
import { watch } from "./internal/scripts.js";
import { Anchor } from "./LinkProvider.js";

export interface MenuListItemProps {
  label: string;
  /** リンク先。子メニューを付けるときは書かない */
  href?: string;
  /** _blankでは、文字の後ろに新規タブのアイコンが付く */
  target?: ComponentProps<"a">["target"];
  /** 今いるページの項目か */
  current?: boolean;
  /** 文字の前に置くアイコン。svgに className="dads-menu-list__front-icon" を付ける */
  icon?: ReactNode;
  /** 文字の後ろに置くアイコン。svgに className="dads-menu-list__tail-icon" を付ける */
  tailIcon?: ReactNode;
  /** 子メニューを開いているか。渡したら、onExpandedChange で受け取った値を入れ直す */
  expanded?: boolean;
  /** expandedを渡さないときの、最初の状態 */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** 子メニュー。MenuListItem を並べる */
  children?: ReactNode;
}

const load = () => import("lav-css/components/menu-list.js");
const isExpanded = (button: HTMLElement) => button.getAttribute("aria-expanded") === "true";

interface SubmenuProps {
  state: Controllable<boolean>;
  content: ReactNode;
  children: ReactNode;
}

/** 押したときの開閉は menu-list.js が行い、その結果を expanded に写す */
function Submenu({ state: [expanded, setExpanded, revision], content, children }: SubmenuProps) {
  const list = useContext(MenuListContext);
  const depth = list.depth + 1;
  const button = useRef<HTMLButtonElement>(null);
  // 開閉の属性は menu-list.js が書き換えるので、Reactからは最初の値だけを書く
  const [initial] = useState(expanded);

  useEffect(() => {
    let isCurrent = true;
    load().then(({ toggleMenuList }) => {
      if (isCurrent && expanded !== isExpanded(button.current!)) {
        toggleMenuList(button.current, expanded);
      }
    });
    return () => {
      isCurrent = false;
    };
  }, [expanded, revision]);

  useEffect(() => {
    const { current: node } = button;
    return watch(node!, { attributeFilter: ["aria-expanded"] }, () =>
      setExpanded(isExpanded(node!)),
    );
  }, [setExpanded]);

  return (
    <li>
      <button
        ref={button}
        className="dads-menu-list__item"
        type="button"
        data-type={list.variant}
        data-size={list.size}
        aria-expanded={initial}
        data-expanded={initial ? "" : undefined}
      >
        {content}
        <svg
          className="dads-menu-list__end-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentcolor"
          aria-hidden="true"
        >
          <path d="M12.5 17.1 3.5 8l1-1 8 8 8-8 1 1-9 9.1Z" />
        </svg>
      </button>
      <ul
        className="dads-menu-list__list"
        style={{ "--menu-list-indentation": depth } as CSSProperties}
        hidden={!initial}
      >
        <MenuListContext value={{ ...list, depth }}>{children}</MenuListContext>
      </ul>
    </li>
  );
}

export function MenuListItem({
  label,
  href,
  target,
  current = false,
  icon,
  tailIcon,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  children,
}: MenuListItemProps) {
  const list = useContext(MenuListContext);
  const state = useControllable(expanded, defaultExpanded, onExpandedChange);
  const content = (
    <>
      {icon}
      <span className="dads-menu-list__label">
        {label}{" "}
        {target === "_blank" && !children && <NewTabIcon className="dads-menu-list__tail-icon" />}{" "}
        {tailIcon}
      </span>
    </>
  );

  if (children) {
    return (
      <Submenu state={state} content={content}>
        {children}
      </Submenu>
    );
  }
  return (
    <li>
      <Anchor
        className="dads-menu-list__item"
        href={href}
        target={target}
        data-type={list.variant}
        data-size={list.size}
        data-current={current ? "" : undefined}
        aria-current={current ? "page" : undefined}
      >
        {content}
      </Anchor>
    </li>
  );
}
