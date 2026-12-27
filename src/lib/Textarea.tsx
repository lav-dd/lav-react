"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useFormReset, useMergedRef } from "./internal/hooks.js";
import { TextareaCounter } from "./internal/TextareaCounter.js";

export interface TextareaProps extends ComponentProps<"textarea"> {
  /** 文字数の上限。入力した数を下に出す。超えても入力は止めず、フォームの送信を止める */
  max?: number;
}

export function Textarea({
  max,
  className,
  "aria-describedby": describedby,
  onChange,
  ref,
  ...rest
}: TextareaProps) {
  const control = useFormControl();
  const textarea = useRef<HTMLTextAreaElement>(null);
  // valueを渡されないときに、文字数を数えるために持つ
  const [typed, setTyped] = useState(String(rest.defaultValue ?? ""));
  const { length } = rest.value === undefined ? typed : String(rest.value ?? "");
  const exceeded = max === undefined ? 0 : Math.max(0, length - max);

  useFormReset(textarea, () => setTyped(textarea.current!.value));

  useEffect(() => {
    textarea.current!.setCustomValidity(exceeded ? `${exceeded}文字超過しています` : "");
  }, [exceeded]);

  return (
    <span className={cx("dads-textarea", className)}>
      <textarea
        id={control?.id}
        rows={4}
        aria-invalid={control?.invalid || undefined}
        {...rest}
        ref={useMergedRef(textarea, ref)}
        className="dads-textarea__textarea"
        aria-describedby={cx(control?.describedby, describedby)}
        onChange={(event) => {
          setTyped(event.currentTarget.value);
          onChange?.(event);
        }}
      />
      {max !== undefined && <TextareaCounter length={length} max={max} />}
    </span>
  );
}
