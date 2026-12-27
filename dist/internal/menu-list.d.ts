export type MenuListVariant = "standard" | "box";
export type MenuListSize = "regular" | "small";
/** MenuListが、中の項目に渡す値。depthは子メニューの深さ */
export declare const MenuListContext: import("react").Context<{
    variant: MenuListVariant;
    size: MenuListSize;
    depth: number;
}>;
