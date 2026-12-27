"use client";

import { type CSSProperties, type ReactNode, useId } from "react";
import { cx } from "./internal/cx.js";
import { Dialog, type DialogElementProps, type DialogOpenProps } from "./internal/Dialog.js";
import { useControllable } from "./internal/hooks.js";
import { CloseIcon } from "./internal/icons.js";

export interface ModalDialogProps extends DialogElementProps, DialogOpenProps {
  /** 見出し */
  heading: string;
  /** 幅。40rem など。書かなければ中身に合わせる */
  width?: string;
  /** outerは画面ごと、innerは本文だけがスクロールする */
  scroll?: "outer" | "inner";
  /** 右上の「閉じる」を出すか */
  closeButton?: boolean;
  /** 下に並べるボタン */
  actions?: ReactNode;
}

/** 開いた直後に、読み上げを見出しから始める。ReactのautoFocusは見出しに効かないので、属性を付ける */
const focusOnOpen = (heading: HTMLHeadingElement | null) => heading?.setAttribute("autofocus", "");

export function ModalDialog({
  heading,
  open,
  defaultOpen = false,
  onOpenChange,
  onClose,
  width,
  scroll = "outer",
  closeButton = true,
  actions,
  className,
  style,
  children,
  ...rest
}: ModalDialogProps) {
  const titleId = useId();
  const state = useControllable(open, defaultOpen, onOpenChange);
  const [, setOpen] = state;
  const body = <div className="dads-modal-dialog__body">{children}</div>;

  return (
    <Dialog
      {...rest}
      state={state}
      onClose={onClose}
      className={cx("dads-modal-dialog", className)}
      aria-labelledby={titleId}
      data-scroll={scroll}
      style={width ? ({ "--modal-dialog-width": width, ...style } as CSSProperties) : style}
    >
      <div className="dads-modal-dialog__dialog">
        <div className="dads-modal-dialog__header">
          <h2 ref={focusOnOpen} id={titleId} className="dads-modal-dialog__heading" tabIndex={-1}>
            {heading}
          </h2>
          {closeButton && (
            <button
              className="dads-modal-dialog__close"
              type="button"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="dads-modal-dialog__close-icon" />
              閉じる
            </button>
          )}
        </div>
        {scroll === "inner" ? <div className="dads-modal-dialog__scroll-area">{body}</div> : body}
        {actions && (
          <div
            className="dads-modal-dialog__actions"
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "end", gap: "0.75rem" }}
          >
            {actions}
          </div>
        )}
      </div>
    </Dialog>
  );
}
