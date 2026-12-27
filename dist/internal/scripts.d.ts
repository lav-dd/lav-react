/**
 * lav-cssのスクリプトを、ブラウザに出てから読み込む。読み込み終わるとtrueを返す。
 * スクリプトは読み込んだ時点で document を使うので、サーバーでは動かない。
 * load は部品の外に書く
 */
export declare function useScripts(load: () => Promise<unknown>): boolean;
/**
 * カスタム要素のスクリプトの読み込みを、HTMLが最後まで届くのを待ってから始める。
 * サーバーがHTMLを少しずつ送るとき（Suspenseなど）、先に定義してしまうと、あとから届いた要素は
 * 中身がまだない状態で動き始め、そのまま動かなくなる
 */
export declare function elementScripts(load: () => Promise<unknown>): () => Promise<void>;
/**
 * lav-cssのスクリプトが書き換える属性や文字を見張り、変わったら知らせる。
 * 開閉の動きはlav-css側が持つので、React側の値はそれに合わせる
 */
export declare function watch(node: Node, options: MutationObserverInit, onChange: () => void): () => void;
