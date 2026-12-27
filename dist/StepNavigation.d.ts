import type { ComponentProps } from "react";
export type StepState = "done" | "completed-1" | "completed-2" | "editing" | "error" | "skipped" | "reached";
export interface Step {
    heading: string;
    description?: string;
    /** 書かなければcurrentから決まる。前のステップはdone、今のステップはreached */
    state?: StepState;
    href?: string;
}
export interface StepNavigationProps extends Omit<ComponentProps<"nav">, "children" | "ref"> {
    steps: readonly Step[];
    /** 今のステップの番号。1から数える */
    current?: number;
    orientation?: "horizontal" | "vertical";
    size?: "normal" | "small";
}
export declare function StepNavigation({ steps, current, orientation, size, className, ...rest }: StepNavigationProps): import("react").JSX.Element;
