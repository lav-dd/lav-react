import type { ComponentProps } from "react";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";

export type ButtonProps = {
  variant?: "solid-fill" | "outline" | "text";
  size?: "lg" | "md" | "sm" | "xs";
  disabled?: boolean;
} & (
  | ({ href: string } & Omit<ComponentProps<"a">, "href">)
  | ({ href?: undefined } & Omit<ComponentProps<"button">, "disabled">)
);

export function Button({
  variant = "solid-fill",
  size = "md",
  disabled = false,
  className,
  ...rest
}: ButtonProps) {
  const common = {
    className: cx("dads-button", className),
    "data-type": variant,
    "data-size": size,
  };

  if (rest.href === undefined) {
    return <button type="button" {...rest} {...common} disabled={disabled} />;
  }
  // リンクにはdisabledがないので、無効のときはhrefを外す
  return disabled ? (
    <a {...rest} {...common} href={undefined} role="link" aria-disabled="true" />
  ) : (
    <Anchor {...rest} {...common} />
  );
}
