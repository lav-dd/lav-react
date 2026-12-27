import { type ComponentProps, type ReactNode } from "react";
export interface TabItem {
    /** この並びの中で重ならない値 */
    id: string;
    label: string;
    /** パネルの中身 */
    content: ReactNode;
}
export interface TabProps extends Omit<ComponentProps<"div">, "children"> {
    /** タブ全体の名前。読み上げに使う */
    label: string;
    /** 並べるタブ */
    tabs: readonly TabItem[];
    /** 選んでいるタブの id。渡したら、onSelectedChange で受け取った値を入れ直す */
    selected?: string;
    /** selectedを渡さないときの、最初のタブ。書かなければ1つ目 */
    defaultSelected?: string;
    onSelectedChange?: (id: string) => void;
    /** タブの位置 */
    position?: "top" | "bottom" | "left" | "right";
    /**
     * タブの間を移るキー。arrowは管理画面などのアプリ、tabは読みもののページに向く。
     * tabでは、切り替えたあとパネルの見出しにフォーカスが移る
     */
    keys?: "arrow" | "tab";
    /** keysがtabのとき、パネルに入る見出しの段階。見出しは読み上げだけに使う */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** keysがarrowのとき、manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
    activation?: "auto" | "manual";
}
export declare function Tab({ label, tabs, selected: selectedProp, defaultSelected, onSelectedChange, position, keys, headingLevel, activation, className, ...rest }: TabProps): import("react").JSX.Element;
