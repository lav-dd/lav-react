import type { ElementProps } from "./internal/types.js";
export interface ProgressIndicatorProps extends ElementProps {
    label?: string;
    /** 進み具合。0から100まで。書かなければ、同じ動きをくり返す */
    value?: number;
    /** 表示するか */
    active?: boolean;
    shape?: "circle" | "line";
    /** 文字を下に置くか、横に置くか、白い面に載せるか */
    variant?: "stacked" | "inlined" | "stacked-underlay";
    /** 始まりと終わりを、読み上げに伝えるか */
    announce?: boolean;
    /** 途中の読み上げの間隔（秒） */
    announceInterval?: number;
}
export declare function ProgressIndicator({ label, value, active, shape, variant, announce, announceInterval, className, ...rest }: ProgressIndicatorProps): import("react").JSX.Element;
