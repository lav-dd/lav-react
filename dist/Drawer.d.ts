import { type DialogElementProps, type DialogOpenProps } from "./internal/Dialog.js";
export interface DrawerProps extends DialogElementProps, DialogOpenProps {
    /** 読み上げ用の見出し */
    heading?: string;
    /** 開く側 */
    placement?: "left" | "right";
}
export declare function Drawer({ heading, open, defaultOpen, onOpenChange, onClose, placement, className, children, ...rest }: DrawerProps): import("react").JSX.Element;
