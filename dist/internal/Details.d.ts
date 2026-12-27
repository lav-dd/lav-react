import { type ComponentProps } from "react";
export interface DetailsProps extends Omit<ComponentProps<"details">, "open"> {
    /** 開いているか。渡したら、onOpenChange で受け取った値を入れ直す */
    open?: boolean;
    /** openを渡さないときの、最初の状態 */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
export declare function Details({ open: openProp, defaultOpen, onOpenChange, onToggle, ref, ...rest }: DetailsProps): import("react").JSX.Element;
