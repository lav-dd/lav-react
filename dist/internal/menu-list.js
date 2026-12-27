"use client";
import { createContext } from "react";
/** MenuListが、中の項目に渡す値。depthは子メニューの深さ */
export const MenuListContext = createContext({ variant: "standard", size: "regular", depth: 0 });
