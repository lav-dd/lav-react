import { type ReactNode } from "react";
import { type DialogElementProps, type DialogOpenProps } from "./internal/Dialog.js";
export interface ModalDialogProps extends DialogElementProps, DialogOpenProps {
    /** 見出し */
    heading: string;
    /** 幅。40rem など。書かなければ中身に合わせる */
    width?: string;
    /** outerは画面ごと、innerは本文だけがスクロールする */
    scroll?: "outer" | "inner";
    /** 右上の「閉じる」を出すか */
    closeButton?: boolean;
    /** 下に並べるボタン */
    actions?: ReactNode;
}
export declare function ModalDialog({ heading, open, defaultOpen, onOpenChange, onClose, width, scroll, closeButton, actions, className, style, children, ...rest }: ModalDialogProps): import("react").JSX.Element;
