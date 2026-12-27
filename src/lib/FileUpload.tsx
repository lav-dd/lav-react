"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button.js";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useControllable, useLatest, useMergedRef } from "./internal/hooks.js";
import { elementScripts, useScripts, watch } from "./internal/scripts.js";
import type { ElementProps } from "./internal/types.js";

export interface ExistingFile {
  name: string;
  /** バイト数 */
  size: number;
}

interface FileUploadElement extends HTMLElement {
  files: { id: string; isExisting: boolean; file?: File }[];
  errors: string[];
  addFiles(files: File[]): void;
  removeFile(id: string): void;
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

const load = elementScripts(() =>
  Promise.all([
    import("lav-css/components/file-upload.js"),
    import("lav-css/components/file-upload-motion.js"),
  ]),
);

const noFiles: readonly File[] = [];

const isSame = <T,>(a: readonly T[], b: readonly T[]) =>
  a.length === b.length && a.every((item, index) => item === b[index]);

function formatSize(bytes: number) {
  if (bytes === 0) return "0B";
  const unit = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${Number((bytes / 1024 ** unit).toFixed(unit && 1))}${["B", "KB", "MB", "GB"][unit]}`;
}

// 送信済みのファイルの行（ExistingItem）と同じ形にする。
// Reactは <template> の中身を content に入れないので、HTMLで渡す
const itemTemplate = {
  __html:
    '<li class="dads-file-upload__file-item"><div class="dads-file-upload__file-marker"></div><div class="dads-file-upload__file-info" data-js-file-info><p><span class="dads-file-upload__file-name" data-slot="fileName"></span> <span class="dads-file-upload__file-meta"><span data-slot="fileSize"></span>（<span data-slot="fileSizeBytes"></span>バイト）</span></p></div><button class="dads-button dads-file-upload__remove-button" type="button" data-type="text" data-size="xs" data-js-remove-button>解除</button></li>',
};

const ExistingItem = ({ name, size }: ExistingFile) => (
  <li className="dads-file-upload__file-item">
    <div className="dads-file-upload__file-marker" />
    <div className="dads-file-upload__file-info" data-js-file-info>
      <p>
        <span className="dads-file-upload__file-name" data-slot="fileName">
          {name}
        </span>{" "}
        <span className="dads-file-upload__file-meta">
          <span data-slot="fileSize">{formatSize(size)}</span>（
          <span data-slot="fileSizeBytes">{size.toLocaleString("ja-JP")}</span>バイト）
        </span>
      </p>
    </div>
    <Button
      className="dads-file-upload__remove-button"
      variant="text"
      size="xs"
      data-js-remove-button
    >
      解除
    </Button>
  </li>
);

export function FileUpload({
  files: filesProp,
  onFilesChange,
  defaultExisting = [],
  onExistingChange,
  onInvalidChange,
  multiple = false,
  accept,
  maxFiles,
  maxFileSize,
  maxTotalSize,
  dropAreaSize = "normal",
  name,
  id,
  className,
  "aria-describedby": describedby,
  ref,
  ...rest
}: FileUploadProps) {
  const control = useFormControl();
  const uid = useId();
  const upload = useRef<FileUploadElement>(null);
  const isReady = useScripts(load);

  const [files, setFiles, revision] = useControllable(filesProp, noFiles, (next) =>
    onFilesChange?.([...next]),
  );
  // 一覧の項目は file-upload.js が消すので、Reactからは最初に並べるだけにする
  const [initial] = useState(defaultExisting);
  const known = useRef({ existing: initial, isInvalid: false });
  const latest = useLatest({ files, setFiles, onExistingChange, onInvalidChange });

  useEffect(() => {
    if (!isReady) return;
    const element = upload.current!;
    const originals = new Map(
      element.files.filter((row) => row.isExisting).map((row, index) => [row.id, initial[index]!]),
    );

    // 要素はファイルが変わったことを知らせないが、そのたびに data-multiple を付け直す
    return watch(element, { attributeFilter: ["data-multiple"] }, () => {
      const { files, setFiles, onExistingChange, onInvalidChange } = latest.current;
      const nextFiles = element.files.flatMap(({ file }) => file ?? []);
      if (!isSame(nextFiles, files)) setFiles(nextFiles);

      const existing = element.files.flatMap(({ id }) => originals.get(id) ?? []);
      const isInvalid = element.errors.length > 0;
      const before = known.current;
      known.current = { existing, isInvalid };
      if (!isSame(existing, before.existing)) onExistingChange?.(existing);
      if (isInvalid !== before.isInvalid) onInvalidChange?.(isInvalid);
    });
  }, [isReady, dropAreaSize, initial, latest]);

  useEffect(() => {
    if (!isReady) return;
    const element = upload.current!;
    const rows = element.files.filter((row) => row.file);
    for (const row of rows) if (!files.includes(row.file!)) element.removeFile(row.id);
    const added = files.filter((file) => !rows.some((row) => row.file === file));
    if (added.length) element.addFiles(added);
  }, [isReady, dropAreaSize, files, revision]);

  const choose = (
    <div className="dads-file-upload__button-area">
      <Button
        id={`${uid}-button`}
        variant="outline"
        aria-labelledby={cx(control?.labelId, `${uid}-button`)}
        aria-describedby={cx(`${uid}-selected`, `${uid}-errors`, control?.describedby, describedby)}
        data-js-select-button
      >
        ファイルを選択
      </Button>
      {dropAreaSize !== "none" && (
        <>
          <span>または、</span>
          <span>このエリア内にドラッグ＆ドロップ</span>
        </>
      )}
    </div>
  );

  return (
    <dads-file-upload
      // file-upload.js は、つながったときの形に合わせて動くので、形が変わったら作り直す
      key={dropAreaSize}
      {...rest}
      ref={useMergedRef(upload, ref)}
      className={cx("dads-file-upload", className)}
      max-files={maxFiles}
      max-file-size={maxFileSize}
      max-total-size={maxTotalSize}
      data-drop-area-size={dropAreaSize === "viewport" ? undefined : "normal"}
    >
      <input
        id={id ?? control?.id ?? `${uid}-input`}
        className="dads-file-upload__input"
        type="file"
        name={name}
        multiple={multiple}
        accept={accept}
        data-js-input
      />
      <div className="dads-u-visually-hidden" aria-live="polite" data-js-announcer />
      <div className="dads-u-visually-hidden" aria-live="assertive" data-js-announcer-assertive />
      <div className="dads-file-upload__inner">
        {dropAreaSize === "none" ? (
          choose
        ) : (
          <div className="dads-file-upload__drop-area" data-js-drop-area>
            {choose}
          </div>
        )}
        <p
          id={`${uid}-selected`}
          className="dads-file-upload__select-summary"
          data-js-select-summary
        />
        <ul
          id={`${uid}-errors`}
          className="dads-file-upload__error-messages"
          data-js-error-messages
        />
        <ul className="dads-file-upload__file-list" hidden={!initial.length} data-js-file-list>
          {initial.map((file, index) => (
            <ExistingItem key={index} {...file} />
          ))}
        </ul>
      </div>
      {dropAreaSize === "viewport" && (
        <div className="dads-file-upload__viewport-overlay" data-js-viewport-overlay hidden>
          <div className="dads-file-upload__viewport-overlay-message">
            <span
              className="dads-file-upload__viewport-overlay-label"
              data-js-viewport-overlay-label
              hidden
            />
            <span>このエリア内にファイルを</span>
            <span>ドラッグ＆ドロップ</span>
          </div>
        </div>
      )}
      <template data-js-template dangerouslySetInnerHTML={itemTemplate} />
    </dads-file-upload>
  );
}
