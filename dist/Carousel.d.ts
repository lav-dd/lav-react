import type { ElementProps } from "./internal/types.js";
export interface CarouselSlide {
    src: string;
    /** 画像の説明 */
    alt: string;
    /** 画像の本来の大きさ。縦横比は全部の画像で揃える */
    width: number;
    height: number;
    /** 押したときに開くページ */
    href?: string;
}
export interface CarouselProps extends ElementProps {
    /** 上に出す見出し */
    heading?: string;
    /** 見出しを出さないときの名前。読み上げに使う */
    label?: string;
    slides: readonly CarouselSlide[];
    /** 今の画像の番号。0から数える。渡したら、onIndexChange で受け取った値を入れ直す */
    index?: number;
    /** indexを渡さないときの、最初の画像の番号 */
    defaultIndex?: number;
    onIndexChange?: (index: number) => void;
}
export declare function Carousel({ slides, index, defaultIndex, onIndexChange, className, ...rest }: CarouselProps): import("react").JSX.Element | null;
