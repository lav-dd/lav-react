import type { HTMLAttributes, RefAttributes } from "react";

/** 決まった型のない要素（カスタム要素）に付けられる属性。childrenは部品ごとに決める */
export type ElementProps = Omit<HTMLAttributes<HTMLElement>, "children" | "defaultValue"> &
  RefAttributes<HTMLElement>;
