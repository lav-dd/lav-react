import { type MenuOpenerProps } from "./internal/MenuOpener.js";
import type { ElementProps } from "./internal/types.js";
export interface LanguageSelectorProps extends ElementProps, Partial<MenuOpenerProps> {
    /** 選べる言語。label はその言語での呼び名、href はその言語のページ */
    languages: readonly {
        lang: string;
        label: string;
        href: string;
    }[];
    /** 今の言語。languages の lang と同じ値 */
    current: string;
}
export declare function LanguageSelector({ languages, current, label, size, appearance, textWeight, className, ...rest }: LanguageSelectorProps): import("react").JSX.Element;
