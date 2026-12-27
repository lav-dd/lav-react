import { type ComponentProps, type ComponentType, type ReactNode } from "react";
export type LinkComponentProps = ComponentProps<"a"> & {
    href: string;
};
export interface LinkProviderProps {
    /** 部品の中のリンクに使うコンポーネント。hrefと、aの属性を受け取る */
    component: ComponentType<LinkComponentProps>;
    children: ReactNode;
}
/** 部品の中のリンクで、ページを読み直さずに移動できるようにする */
export declare function LinkProvider({ component, children }: LinkProviderProps): import("react").JSX.Element;
/** 部品の中で使う <a>。ページの中へのリンクと、行き先のないリンクは、いつもただの <a> になる */
export declare function Anchor({ href, ...rest }: ComponentProps<"a">): import("react").JSX.Element;
