import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "./internal/cx.js";
export function DescriptionList({ marker, className, ...rest }) {
    return _jsx("dl", { ...rest, className: cx("dads-description-list", className), "data-marker": marker });
}
