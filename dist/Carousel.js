"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useLayoutEffect, useRef } from "react";
import { cx } from "./internal/cx.js";
import { useControllable, useMergedRef } from "./internal/hooks.js";
import { DisclosureIcon, NextIcon, PreviousIcon } from "./internal/icons.js";
import { elementScripts, watch } from "./internal/scripts.js";
import { Anchor } from "./LinkProvider.js";
const load = elementScripts(() => Promise.all([
    import("lav-css/components/carousel.js"),
    import("lav-css/components/carousel-motion.js"),
]));
const SlideImage = ({ slide, alt = "" }) => (_jsx("img", { src: slide.src, width: slide.width, height: slide.height, alt: alt }));
export function Carousel({ slides, index, defaultIndex = 0, onIndexChange, className, ...rest }) {
    const state = useControllable(index, defaultIndex, onIndexChange);
    const [first] = slides;
    if (!first)
        return null;
    if (slides.length === 1) {
        const { heading, label, ref, ...attributes } = rest;
        const link = {
            className: "dads-carousel-single__link",
            children: (_jsx("img", { className: "dads-carousel-single__image", src: first.src, width: first.width, height: first.height, alt: first.alt })),
        };
        return (_jsx("div", { ...attributes, ref: ref, className: cx("dads-carousel-single", className), children: first.href === undefined ? _jsx("div", { ...link }) : _jsx(Anchor, { ...link, href: first.href }) }));
    }
    return (_jsx(CarouselRegion
    // carousel.js が中身を組み替えるので、画像が変わったら全部作り直す
    , { ...rest, className: cx("dads-carousel", className), slides: slides, state: state }, JSON.stringify(slides)));
}
/** 画像の入れ替えは carousel.js が行い、今の番号を index に写す */
function CarouselRegion({ heading, label, slides, state: [index, setIndex, revision], ref, ...rest }) {
    const headingId = useId();
    const carousel = useRef(null);
    const readIndex = () => Number(carousel.current.querySelector("[data-js-current-number]").textContent) - 1;
    // carousel.js は、画面に出た次のコマで最初の画像を並べる。その前に番号を渡す
    useLayoutEffect(() => {
        let isCurrent = true;
        load().then(() => {
            if (isCurrent && index !== readIndex())
                carousel.current.goTo(index);
        });
        return () => {
            isCurrent = false;
        };
    }, [index, revision]);
    useLayoutEffect(() => {
        const number = carousel.current.querySelector("[data-js-current-number]");
        return watch(number, { childList: true }, () => setIndex(readIndex()));
    }, [setIndex]);
    return (_jsx("dads-carousel", { ...rest, ref: useMergedRef(carousel, ref), "breakpoint-rem": "64", role: "region", "aria-labelledby": heading ? headingId : undefined, "aria-label": heading ? undefined : label, "data-js-unit": "\u30B9\u30E9\u30A4\u30C9", children: _jsxs("div", { className: "dads-carousel__inner", children: [heading && (_jsx("h2", { id: headingId, className: "dads-carousel__heading", children: heading })), _jsx("div", { className: "dads-carousel__panels", children: _jsxs("div", { className: "dads-carousel__panel-set", children: [_jsx("p", { className: "dads-carousel__number dads-carousel__panel-number", "aria-current": "true", "aria-hidden": "true", "data-js-current-number": true, children: "1" }), _jsx("div", { className: "dads-carousel__main", "aria-live": "polite", "aria-atomic": "true", children: _jsx("div", { className: "dads-carousel__main-panel", "data-js-main-panel": true, children: _jsxs("a", { className: "dads-carousel__main-link", href: slides[0].href, "data-js-main-link": true, children: [_jsx("span", { className: "dads-u-visually-hidden", "data-js-main-label": true, children: "\u30B9\u30E9\u30A4\u30C91" }), _jsx("div", { className: "dads-carousel__image-container", "data-js-main-images": true, children: _jsx(SlideImage, { slide: slides[0], alt: slides[0].alt }) })] }) }) }), _jsx("p", { className: "dads-carousel__next", children: _jsxs("button", { type: "button", "data-js-next-button": true, children: [_jsx("span", { className: "dads-carousel__next-image-container", "data-js-next-image-container": true, children: _jsx(SlideImage, { slide: slides[1] }) }), _jsx("span", { className: "dads-carousel__next-image-label", children: "\u6B21\u306E\u30B9\u30E9\u30A4\u30C9" })] }) }), _jsx("div", { className: "dads-carousel__main-bg", children: _jsx("div", { "data-js-main-bg": true }) }), _jsx("div", { className: "dads-carousel__next-bg", children: _jsx("div", { "data-js-next-bg": true }) })] }) }), _jsxs("div", { className: "dads-carousel__controls", children: [_jsx("dads-carousel-step-nav", { children: _jsx("ul", { className: "dads-carousel__step-nav", role: "tablist", "aria-label": "\u30B9\u30E9\u30A4\u30C9\u9078\u629E", children: slides.map((_, i) => (_jsx("li", { role: "presentation", children: _jsxs("button", { className: "dads-carousel__step dads-carousel__number", type: "button", role: "tab", children: [_jsx("span", { className: "dads-u-visually-hidden", children: "\u30B9\u30E9\u30A4\u30C9" }), i + 1] }) }, i))) }) }), _jsxs("p", { className: "dads-carousel__page-nav", children: [_jsxs("button", { type: "button", "data-js-prev-slide-button": true, children: [_jsx(PreviousIcon, {}), _jsx("span", { className: "dads-u-visually-hidden", children: "\u524D\u306E\u30B9\u30E9\u30A4\u30C9" })] }), _jsx("span", { "data-js-current-slide": true }), _jsxs("button", { type: "button", "data-js-next-slide-button": true, children: [_jsx(NextIcon, {}), _jsx("span", { className: "dads-u-visually-hidden", children: "\u6B21\u306E\u30B9\u30E9\u30A4\u30C9" })] })] }), _jsxs("details", { className: "dads-carousel__others dads-disclosure", children: [_jsxs("summary", { className: "dads-disclosure__summary", children: [_jsx(DisclosureIcon, {}), "\u3059\u3079\u3066\u306E\u30B9\u30E9\u30A4\u30C9"] }), _jsx("div", { className: "dads-carousel__others-content dads-disclosure__content", children: _jsx("ul", { "data-js-slide-container": true, children: slides.map((slide, i) => (_jsxs("li", { className: "dads-carousel__panel-set", "data-js-slide": true, children: [_jsx("p", { className: "dads-carousel__number dads-carousel__panel-number", "aria-hidden": "true", children: i + 1 }), _jsx("div", { className: "dads-carousel__main", children: _jsxs("a", { className: "dads-carousel__main-link", href: slide.href, children: [_jsx("span", { className: "dads-u-visually-hidden", children: `スライド${i + 1}` }), _jsx("div", { className: "dads-carousel__image-container", children: _jsx(SlideImage, { slide: slide, alt: slide.alt }) })] }) }), _jsx("div", { className: "dads-carousel__main-bg", children: _jsx("div", { "data-js-bg-container": true }) })] }, i))) }) })] })] })] }) }));
}
