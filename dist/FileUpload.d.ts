import type { ElementProps } from "./internal/types.js";
export interface ExistingFile {
    name: string;
    /** バイト数 */
    size: number;
}
export interface FileUploadProps extends ElementProps {
    /** 選んだファイル。エラーのあるファイルも入る。渡したら、onFilesChange で受け取った値を入れ直す */
    files?: readonly File[];
    onFilesChange?: (files: File[]) => void;
    /** 送信済みのファイル。最初に渡したものだけを一覧に出す */
    defaultExisting?: readonly ExistingFile[];
    /** 送信済みのファイルの「解除」を押すと、残ったファイルで呼ぶ */
    onExistingChange?: (existing: ExistingFile[]) => void;
    /** 数、大きさ、種類のどれかがエラーになるとtrueで呼ぶ。直るとfalseで呼ぶ */
    onInvalidChange?: (invalid: boolean) => void;
    multiple?: boolean;
    /** 選べる種類。input の accept と同じ書き方 */
    accept?: string;
    maxFiles?: number;
    /** 1ファイルの大きさの上限。5MBのように、B、KB、MB、GBで書く */
    maxFileSize?: string;
    /** 全部を合わせた大きさの上限 */
    maxTotalSize?: string;
    /** ドロップできる範囲。normalは枠の中、viewportはウィンドウ全体、noneはボタンだけ */
    dropAreaSize?: "normal" | "viewport" | "none";
    name?: string;
}
export declare function FileUpload({ files: filesProp, onFilesChange, defaultExisting, onExistingChange, onInvalidChange, multiple, accept, maxFiles, maxFileSize, maxTotalSize, dropAreaSize, name, id, className, "aria-describedby": describedby, ref, ...rest }: FileUploadProps): import("react").JSX.Element;
