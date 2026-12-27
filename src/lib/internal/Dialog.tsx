"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { type Controllable, useMergedRef } from "./hooks.js";

export interface DialogOpenProps {
  /** 開いているか。渡したら、onOpenChange で受け取った値を入れ直す */
  open?: boolean;
  /** openを渡さないときの、最初の状態 */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 閉じる動きが終わったあとに呼ぶ */
  onClose?: () => void;
}

export type DialogElementProps = Omit<
  ComponentProps<"dialog">,
  "title" | "open" | "onClose" | "onCancel"
>;

type Props = DialogElementProps & {
  state: Controllable<boolean>;
  onClose: (() => void) | undefined;
};

const load = () => import("lav-css/components/dialog-motion.js");

export function Dialog({ state: [open, setOpen, revision], onClose, ref, ...rest }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current!;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) load().then(({ closeDialog }) => closeDialog(dialog));
  }, [open, revision]);

  return (
    <dialog
      {...rest}
      ref={useMergedRef(dialogRef, ref)}
      onCancel={(event) => {
        // 中のファイル選択を取り消したときの cancel も、ここまで伝わってくる
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        setOpen(false);
      }}
      onClose={(event) => {
        if (event.target !== event.currentTarget) return;
        // 閉じる動きの途中で open が true に戻ったときは、開き直す
        if (open && event.currentTarget.hasAttribute("data-closing")) {
          event.currentTarget.showModal();
          return;
        }
        setOpen(false);
        onClose?.();
      }}
    />
  );
}
