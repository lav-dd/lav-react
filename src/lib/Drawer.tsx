"use client";

import { useEffect, useId, useRef } from "react";
import { HamburgerMenuButton } from "./HamburgerMenuButton.js";
import { cx } from "./internal/cx.js";
import { Dialog, type DialogElementProps, type DialogOpenProps } from "./internal/Dialog.js";
import { useControllable } from "./internal/hooks.js";
import { isLeaving } from "./internal/links.js";

export interface DrawerProps extends DialogElementProps, DialogOpenProps {
  /** 読み上げ用の見出し */
  heading?: string;
  /** 開く側 */
  placement?: "left" | "right";
}

export function Drawer({
  heading = "メニュー",
  open,
  defaultOpen = false,
  onOpenChange,
  onClose,
  placement = "left",
  className,
  children,
  ...rest
}: DrawerProps) {
  const headingId = useId();
  const state = useControllable(open, defaultOpen, onOpenChange);
  const [, setOpen] = state;
  const body = useRef<HTMLDivElement>(null);

  // ReactのonClickだと、ルーターのリンクが移動を引き受けたあとに届くので、見分けられない
  useEffect(() => {
    const { current: node } = body;
    const handle = (event: MouseEvent) => {
      if (isLeaving(event)) setOpen(false);
    };
    node!.addEventListener("click", handle);
    return () => node!.removeEventListener("click", handle);
  }, [setOpen]);

  return (
    <Dialog
      {...rest}
      state={state}
      onClose={onClose}
      className={cx("dads-drawer", className)}
      data-placement={placement}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="dads-u-visually-hidden">
        {heading}
      </h2>
      <div className="dads-drawer__header">
        <HamburgerMenuButton action="close" onClick={() => setOpen(false)} />
      </div>
      <div ref={body} className="dads-drawer__body">
        {children}
      </div>
    </Dialog>
  );
}
