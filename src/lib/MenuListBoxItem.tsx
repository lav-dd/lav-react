"use client";

import type { ReactNode } from "react";

export interface MenuListBoxItemProps {
  label: string;
  /** 選んだときに呼ぶ。一覧は自動で閉じる */
  onClick?: () => void;
  /** 文字の前に置くアイコン。svgに className="dads-menu-list__front-icon" を付ける */
  icon?: ReactNode;
  /** 文字の後ろに置くアイコン。svgに className="dads-menu-list__tail-icon" を付ける */
  tailIcon?: ReactNode;
}

export function MenuListBoxItem({ label, onClick, icon, tailIcon }: MenuListBoxItemProps) {
  return (
    <li role="presentation">
      <button
        className="dads-menu-list__item"
        type="button"
        data-type="box"
        data-size="regular"
        role="menuitem"
        data-js-menu-item
        onClick={() => onClick?.()}
      >
        {icon}
        <span className="dads-menu-list__label">
          {label}
          {tailIcon}
        </span>
      </button>
    </li>
  );
}
