import { type ComponentProps } from "react";
export interface PageNavigationProps extends Omit<ComponentProps<"nav">, "children"> {
    /** 全部のページ数 */
    total: number;
    /** 今のページ。1から数える。渡したら、onPageChange で受け取った値を入れ直す */
    page?: number;
    /** pageを渡さないときの、最初のページ */
    defaultPage?: number;
    onPageChange?: (page: number) => void;
    /** arrowは矢印だけ、ほかは文字付き */
    variant?: "arrow" | "text" | "outline";
    size?: "lg" | "md" | "sm" | "xs";
    /** ナビゲーションの名前。読み上げに使う */
    label?: string;
}
export declare function PageNavigation({ total, page: pageProp, defaultPage, onPageChange, variant, size, label, className, ref, ...rest }: PageNavigationProps): import("react").JSX.Element;
