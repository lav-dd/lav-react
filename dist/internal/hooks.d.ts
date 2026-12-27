import { type Ref, type RefObject } from "react";
/** 最後に描いたときの値。あとから呼ばれる処理の中で読む */
export declare function useLatest<T>(value: T): RefObject<T>;
export type Controllable<T> = readonly [value: T, setValue: (next: T) => void, revision: number];
/**
 * 使う側が値を渡せばその値を、渡さなければ自分で持つ値を使う。
 * lav-cssのスクリプトやブラウザは、値より先に画面を変える。使う側が値を変えなかったときに
 * 画面を値に合わせ直せるように、setValue のたびに revision を増やして描き直す
 */
export declare function useControllable<T>(value: T | undefined, defaultValue: T, onChange: ((value: T) => void) | undefined): Controllable<T>;
/** 中で使うrefと、使う側から渡されたrefの両方に、同じ要素を入れる */
export declare function useMergedRef<Outer, Inner extends Outer>(inner: RefObject<Inner | null>, outer: Ref<Outer> | undefined): (node: Outer) => () => void;
/** 入力欄のあるフォームがリセットされ、値が戻ったあとに呼ぶ */
export declare function useFormReset(ref: RefObject<HTMLElement | null>, onReset: () => void): void;
