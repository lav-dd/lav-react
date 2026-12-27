import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { CloseIcon } from "./internal/icons.js";

export interface HamburgerMenuButtonProps extends Omit<ComponentProps<"button">, "children"> {
  /** openは「メニュー」、closeは「閉じる」のボタン */
  action?: "open" | "close";
  /** ボタンの文字 */
  label?: string;
}

export function HamburgerMenuButton({
  action = "open",
  label = action === "open" ? "メニュー" : "閉じる",
  className,
  ...rest
}: HamburgerMenuButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={cx("dads-hamburger-menu-button", className)}
      // lav-cssは、この属性で「閉じる」のボタンを見分ける
      {...(action === "close" && { command: "close" })}
    >
      {action === "close" ? (
        <CloseIcon className="dads-hamburger-menu-button__icon" />
      ) : (
        <svg
          className="dads-hamburger-menu-button__icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="currentcolor" />
        </svg>
      )}
      {label}
    </button>
  );
}
