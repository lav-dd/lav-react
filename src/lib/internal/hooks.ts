import {
  type Ref,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
} from "react";

/** 最後に描いたときの値。あとから呼ばれる処理の中で読む */
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  useLayoutEffect(() => {
    ref.current = value;
  });
  return ref;
}

export type Controllable<T> = readonly [value: T, setValue: (next: T) => void, revision: number];

/**
 * 使う側が値を渡せばその値を、渡さなければ自分で持つ値を使う。
 * lav-cssのスクリプトやブラウザは、値より先に画面を変える。使う側が値を変えなかったときに
 * 画面を値に合わせ直せるように、setValue のたびに revision を増やして描き直す
 */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange: ((value: T) => void) | undefined,
): Controllable<T> {
  const [inner, setInner] = useState(defaultValue);
  const [revision, redraw] = useReducer((count: number) => count + 1, 0);
  const current = value === undefined ? inner : value;
  const latest = useLatest({ current, onChange });

  const setValue = useCallback(
    (next: T) => {
      const { current, onChange } = latest.current;
      latest.current = { current: next, onChange };
      setInner(() => next);
      redraw();
      if (!Object.is(current, next)) onChange?.(next);
    },
    [latest],
  );
  return [current, setValue, revision];
}

/** 中で使うrefと、使う側から渡されたrefの両方に、同じ要素を入れる */
export function useMergedRef<Outer, Inner extends Outer>(
  inner: RefObject<Inner | null>,
  outer: Ref<Outer> | undefined,
) {
  return useCallback(
    (node: Outer) => {
      inner.current = node as Inner;
      const cleanup = typeof outer === "function" ? outer(node) : undefined;
      if (outer && typeof outer === "object") outer.current = node;
      return () => {
        inner.current = null;
        if (typeof cleanup === "function") cleanup();
        else if (typeof outer === "function") outer(null);
        else if (outer) outer.current = null;
      };
    },
    [inner, outer],
  );
}

/** 入力欄のあるフォームがリセットされ、値が戻ったあとに呼ぶ */
export function useFormReset(ref: RefObject<HTMLElement | null>, onReset: () => void) {
  const latest = useLatest(onReset);
  useEffect(() => {
    const handle = (event: Event) => {
      if (!ref.current || ref.current.closest("form") !== event.target) return;
      // resetイベントは、値が戻る前に届く
      setTimeout(() => {
        if (ref.current) latest.current();
      });
    };
    document.addEventListener("reset", handle);
    return () => document.removeEventListener("reset", handle);
  }, [ref, latest]);
}
