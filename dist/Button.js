import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
import { Anchor } from "./LinkProvider.js";
export function Button({ variant = "solid-fill", size = "md", disabled = false, className, ...rest }) {
    const common = {
        className: cx("dads-button", className),
        "data-type": variant,
        "data-size": size,
    };
    if (rest.href === undefined) {
        return _jsx("button", { type: "button", ...rest, ...common, disabled: disabled });
    }
    // リンクにはdisabledがないので、無効のときはhrefを外す
    return disabled ? (_jsx("a", { ...rest, ...common, href: undefined, role: "link", "aria-disabled": "true" })) : (_jsx(Anchor, { ...rest, ...common }));
}
