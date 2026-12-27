import { useEffect, useState } from "react";

// Safari（WebKit）では、ページの中で一度も customElements に触れないうちに作った要素が、
// あとからスクリプトを読み込んでも動き始めないことがある。カスタム要素を使う部品は
// このファイルを読み込むので、要素を作る前にここで触れておく
globalThis.customElements?.get("dads-");

/**
 * lav-cssのスクリプトを、ブラウザに出てから読み込む。読み込み終わるとtrueを返す。
 * スクリプトは読み込んだ時点で document を使うので、サーバーでは動かない。
 * load は部品の外に書く
 */
export function useScripts(load: () => Promise<unknown>) {
  const [isReady, setReady] = useState(false);
  useEffect(() => {
    let isMounted = true;
    load().then(() => {
      if (isMounted) setReady(true);
    });
    return () => {
      isMounted = false;
    };
  }, [load]);
  return isReady;
}

/**
 * カスタム要素のスクリプトの読み込みを、HTMLが最後まで届くのを待ってから始める。
 * サーバーがHTMLを少しずつ送るとき（Suspenseなど）、先に定義してしまうと、あとから届いた要素は
 * 中身がまだない状態で動き始め、そのまま動かなくなる
 */
export function elementScripts(load: () => Promise<unknown>) {
  return async () => {
    if (document.readyState === "loading") {
      await new Promise((resolve) =>
        document.addEventListener("DOMContentLoaded", resolve, { once: true }),
      );
    }
    await load();
  };
}

/**
 * lav-cssのスクリプトが書き換える属性や文字を見張り、変わったら知らせる。
 * 開閉の動きはlav-css側が持つので、React側の値はそれに合わせる
 */
export function watch(node: Node, options: MutationObserverInit, onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(node, options);
  return () => observer.disconnect();
}
