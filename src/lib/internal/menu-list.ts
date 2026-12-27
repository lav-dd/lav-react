"use client";

import { createContext } from "react";

export type MenuListVariant = "standard" | "box";
export type MenuListSize = "regular" | "small";

/** MenuListが、中の項目に渡す値。depthは子メニューの深さ */
export const MenuListContext = createContext<{
  variant: MenuListVariant;
  size: MenuListSize;
  depth: number;
}>({ variant: "standard", size: "regular", depth: 0 });
