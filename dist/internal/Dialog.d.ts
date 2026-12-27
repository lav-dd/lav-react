import { type ComponentProps } from "react";
import { type Controllable } from "./hooks.js";
export interface DialogOpenProps {
    /** 開いているか。渡したら、onOpenChange で受け取った値を入れ直す */
    open?: boolean;
    /** openを渡さないときの、最初の状態 */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 閉じる動きが終わったあとに呼ぶ */
    onClose?: () => void;
}
export type DialogElementProps = Omit<ComponentProps<"dialog">, "title" | "open" | "onClose" | "onCancel">;
type Props = DialogElementProps & {
    state: Controllable<boolean>;
    onClose: (() => void) | undefined;
};
export declare function Dialog({ state: [open, setOpen, revision], onClose, ref, ...rest }: Props): import("react").JSX.Element;
export {};
