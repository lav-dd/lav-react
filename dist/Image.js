import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
export function Image({ href, bordered = false, fullWidth = false, caption, captionAppearance, className, ...rest }) {
    const area = {
        className: "dads-image__image-area",
        "data-bordered": bordered ? "" : undefined,
        children: _jsx("img", { ...rest, className: "dads-image__img" }),
    };
    return (_jsxs("figure", { className: cx("dads-image", className), "data-full-width": fullWidth ? "" : undefined, children: [href === undefined ? _jsx("div", { ...area }) : _jsx(Anchor, { ...area, href: href }), caption && (_jsx("figcaption", { className: "dads-image__caption", "data-style": captionAppearance, children: caption }))] }));
}
