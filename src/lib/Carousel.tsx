"use client";

import { type Ref, useId, useLayoutEffect, useRef } from "react";
import { cx } from "./internal/cx.js";
import { type Controllable, useControllable, useMergedRef } from "./internal/hooks.js";
import { DisclosureIcon, NextIcon, PreviousIcon } from "./internal/icons.js";
import { elementScripts, watch } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";
import { Anchor } from "./LinkProvider.js";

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

interface CarouselElement extends HTMLElement {
  goTo(index: number): void;
}

const load = elementScripts(() =>
  Promise.all([
    import("lav-css/components/carousel.js"),
    import("lav-css/components/carousel-motion.js"),
  ]),
);

const SlideImage = ({ slide, alt = "" }: { slide: CarouselSlide; alt?: string }) => (
  <img src={slide.src} width={slide.width} height={slide.height} alt={alt} />
);

export function Carousel({
  slides,
  index,
  defaultIndex = 0,
  onIndexChange,
  className,
  ...rest
}: CarouselProps) {
  const state = useControllable(index, defaultIndex, onIndexChange);
  const [first] = slides;

  if (!first) return null;
  if (slides.length === 1) {
    const { heading, label, ref, ...attributes } = rest;
    const link = {
      className: "dads-carousel-single__link",
      children: (
        <img
          className="dads-carousel-single__image"
          src={first.src}
          width={first.width}
          height={first.height}
          alt={first.alt}
        />
      ),
    };
    return (
      <div
        {...attributes}
        ref={ref as Ref<HTMLDivElement>}
        className={cx("dads-carousel-single", className)}
      >
        {first.href === undefined ? <div {...link} /> : <Anchor {...link} href={first.href} />}
      </div>
    );
  }
  return (
    <CarouselRegion
      // carousel.js が中身を組み替えるので、画像が変わったら全部作り直す
      key={JSON.stringify(slides)}
      {...rest}
      className={cx("dads-carousel", className)}
      slides={slides}
      state={state}
    />
  );
}

type RegionProps = Omit<CarouselProps, "index" | "defaultIndex" | "onIndexChange"> & {
  state: Controllable<number>;
};

/** 画像の入れ替えは carousel.js が行い、今の番号を index に写す */
function CarouselRegion({
  heading,
  label,
  slides,
  state: [index, setIndex, revision],
  ref,
  ...rest
}: RegionProps) {
  const headingId = useId();
  const carousel = useRef<CarouselElement>(null);
  const readIndex = () =>
    Number(carousel.current!.querySelector("[data-js-current-number]")!.textContent) - 1;

  // carousel.js は、画面に出た次のコマで最初の画像を並べる。その前に番号を渡す
  useLayoutEffect(() => {
    let isCurrent = true;
    load().then(() => {
      if (isCurrent && index !== readIndex()) carousel.current!.goTo(index);
    });
    return () => {
      isCurrent = false;
    };
  }, [index, revision]);

  useLayoutEffect(() => {
    const number = carousel.current!.querySelector("[data-js-current-number]")!;
    return watch(number, { childList: true }, () => setIndex(readIndex()));
  }, [setIndex]);

  return (
    <dads-carousel
      {...rest}
      ref={useMergedRef(carousel, ref)}
      breakpoint-rem="64"
      role="region"
      aria-labelledby={heading ? headingId : undefined}
      aria-label={heading ? undefined : label}
      data-js-unit="スライド"
    >
      <div className="dads-carousel__inner">
        {heading && (
          <h2 id={headingId} className="dads-carousel__heading">
            {heading}
          </h2>
        )}
        <div className="dads-carousel__panels">
          <div className="dads-carousel__panel-set">
            <p
              className="dads-carousel__number dads-carousel__panel-number"
              aria-current="true"
              aria-hidden="true"
              data-js-current-number
            >
              1
            </p>
            <div className="dads-carousel__main" aria-live="polite" aria-atomic="true">
              <div className="dads-carousel__main-panel" data-js-main-panel>
                {/* リンク先は carousel.js が付け替える */}
                <a className="dads-carousel__main-link" href={slides[0]!.href} data-js-main-link>
                  <span className="dads-u-visually-hidden" data-js-main-label>
                    スライド1
                  </span>
                  <div className="dads-carousel__image-container" data-js-main-images>
                    <SlideImage slide={slides[0]!} alt={slides[0]!.alt} />
                  </div>
                </a>
              </div>
            </div>
            <p className="dads-carousel__next">
              <button type="button" data-js-next-button>
                <span className="dads-carousel__next-image-container" data-js-next-image-container>
                  <SlideImage slide={slides[1]!} />
                </span>
                <span className="dads-carousel__next-image-label">次のスライド</span>
              </button>
            </p>
            <div className="dads-carousel__main-bg">
              <div data-js-main-bg />
            </div>
            <div className="dads-carousel__next-bg">
              <div data-js-next-bg />
            </div>
          </div>
        </div>
        <div className="dads-carousel__controls">
          <dads-carousel-step-nav>
            <ul className="dads-carousel__step-nav" role="tablist" aria-label="スライド選択">
              {slides.map((_, i) => (
                <li key={i} role="presentation">
                  <button
                    className="dads-carousel__step dads-carousel__number"
                    type="button"
                    role="tab"
                  >
                    <span className="dads-u-visually-hidden">スライド</span>
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>
          </dads-carousel-step-nav>
          <p className="dads-carousel__page-nav">
            <button type="button" data-js-prev-slide-button>
              <PreviousIcon />
              <span className="dads-u-visually-hidden">前のスライド</span>
            </button>
            <span data-js-current-slide />
            <button type="button" data-js-next-slide-button>
              <NextIcon />
              <span className="dads-u-visually-hidden">次のスライド</span>
            </button>
          </p>
          <details className="dads-carousel__others dads-disclosure">
            <summary className="dads-disclosure__summary">
              <DisclosureIcon />
              すべてのスライド
            </summary>
            <div className="dads-carousel__others-content dads-disclosure__content">
              <ul data-js-slide-container>
                {slides.map((slide, i) => (
                  <li key={i} className="dads-carousel__panel-set" data-js-slide>
                    <p
                      className="dads-carousel__number dads-carousel__panel-number"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </p>
                    <div className="dads-carousel__main">
                      <a className="dads-carousel__main-link" href={slide.href}>
                        <span className="dads-u-visually-hidden">{`スライド${i + 1}`}</span>
                        <div className="dads-carousel__image-container">
                          <SlideImage slide={slide} alt={slide.alt} />
                        </div>
                      </a>
                    </div>
                    <div className="dads-carousel__main-bg">
                      <div data-js-bg-container />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </div>
    </dads-carousel>
  );
}
