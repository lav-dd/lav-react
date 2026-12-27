import type { ComponentProps, ReactNode } from "react";
export interface SearchBoxProps extends Omit<ComponentProps<"input">, "size" | "type" | "children"> {
    size?: "lg" | "md" | "sm";
    /** 読み上げに使う、入力欄の名前 */
    label?: string;
    buttonLabel?: string;
    /** 検索対象の選択肢。入れると、入力欄の左に選択欄が付く */
    scopes?: readonly {
        value: string;
        label: string;
    }[];
    /** 選んでいる検索対象。渡したら、onScopeChange で受け取った値を入れ直す */
    scope?: string;
    /** scopeを渡さないときの、最初の検索対象。書かなければscopesの1つ目 */
    defaultScope?: string;
    onScopeChange?: (scope: string) => void;
    scopeLabel?: string;
    scopeName?: string;
    /** 詳細検索の中身。検索ボタンは自動で付く */
    detail?: ReactNode;
    detailLabel?: string;
    detailOpen?: boolean;
    defaultDetailOpen?: boolean;
    onDetailOpenChange?: (open: boolean) => void;
}
/** valueやonChangeなどは、入力欄に付く */
export declare function SearchBox({ size, label, buttonLabel, scopes, scope: scopeProp, defaultScope, onScopeChange, scopeLabel, scopeName, detail, detailLabel, detailOpen, defaultDetailOpen, onDetailOpenChange, className, ...rest }: SearchBoxProps): import("react").JSX.Element;
