"use client";

import { type ComponentProps, useLayoutEffect, useRef } from "react";
import { useControllable, useMergedRef } from "./hooks.js";

export interface DetailsProps extends Omit<ComponentProps<"details">, "open"> {
  /** 開いているか。渡したら、onOpenChange で受け取った値を入れ直す */
  open?: boolean;
  /** openを渡さないときの、最初の状態 */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Details({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onToggle,
  ref,
  ...rest
}: DetailsProps) {
  const [open, setOpen, revision] = useControllable(openProp, defaultOpen, onOpenChange);
  const details = useRef<HTMLDetailsElement>(null);

  // 押すと、ブラウザが先に開閉する。使う側がopenを変えなかったら、ここで元に戻す
  useLayoutEffect(() => {
    details.current!.open = open;
  }, [open, revision]);

  return (
    <details
      {...rest}
      ref={useMergedRef(details, ref)}
      open={open}
      onToggle={(event) => {
        onToggle?.(event);
        if (event.currentTarget.open !== open) setOpen(event.currentTarget.open);
      }}
    />
  );
}
