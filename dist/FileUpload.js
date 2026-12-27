"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button.js";
import { cx } from "./internal/cx.js";
import { useFormControl } from "./internal/form-control.js";
import { useControllable, useLatest, useMergedRef } from "./internal/hooks.js";
import { elementScripts, useScripts, watch } from "./internal/scripts.js";
const load = elementScripts(() => Promise.all([
    import("lav-css/components/file-upload.js"),
    import("lav-css/components/file-upload-motion.js"),
]));
const noFiles = [];
const isSame = (a, b) => a.length === b.length && a.every((item, index) => item === b[index]);
function formatSize(bytes) {
    if (bytes === 0)
        return "0B";
    const unit = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)));
    return `${Number((bytes / 1024 ** unit).toFixed(unit && 1))}${["B", "KB", "MB", "GB"][unit]}`;
}
// 送信済みのファイルの行（ExistingItem）と同じ形にする。
// Reactは <template> の中身を content に入れないので、HTMLで渡す
const itemTemplate = {
    __html: '<li class="dads-file-upload__file-item"><div class="dads-file-upload__file-marker"></div><div class="dads-file-upload__file-info" data-js-file-info><p><span class="dads-file-upload__file-name" data-slot="fileName"></span> <span class="dads-file-upload__file-meta"><span data-slot="fileSize"></span>（<span data-slot="fileSizeBytes"></span>バイト）</span></p></div><button class="dads-button dads-file-upload__remove-button" type="button" data-type="text" data-size="xs" data-js-remove-button>解除</button></li>',
};
const ExistingItem = ({ name, size }) => (_jsxs("li", { className: "dads-file-upload__file-item", children: [_jsx("div", { className: "dads-file-upload__file-marker" }), _jsx("div", { className: "dads-file-upload__file-info", "data-js-file-info": true, children: _jsxs("p", { children: [_jsx("span", { className: "dads-file-upload__file-name", "data-slot": "fileName", children: name }), " ", _jsxs("span", { className: "dads-file-upload__file-meta", children: [_jsx("span", { "data-slot": "fileSize", children: formatSize(size) }), "\uFF08", _jsx("span", { "data-slot": "fileSizeBytes", children: size.toLocaleString("ja-JP") }), "\u30D0\u30A4\u30C8\uFF09"] })] }) }), _jsx(Button, { className: "dads-file-upload__remove-button", variant: "text", size: "xs", "data-js-remove-button": true, children: "\u89E3\u9664" })] }));
export function FileUpload({ files: filesProp, onFilesChange, defaultExisting = [], onExistingChange, onInvalidChange, multiple = false, accept, maxFiles, maxFileSize, maxTotalSize, dropAreaSize = "normal", name, id, className, "aria-describedby": describedby, ref, ...rest }) {
    const control = useFormControl();
    const uid = useId();
    const upload = useRef(null);
    const isReady = useScripts(load);
    const [files, setFiles, revision] = useControllable(filesProp, noFiles, (next) => onFilesChange?.([...next]));
    // 一覧の項目は file-upload.js が消すので、Reactからは最初に並べるだけにする
    const [initial] = useState(defaultExisting);
    const known = useRef({ existing: initial, isInvalid: false });
    const latest = useLatest({ files, setFiles, onExistingChange, onInvalidChange });
    useEffect(() => {
        if (!isReady)
            return;
        const element = upload.current;
        const originals = new Map(element.files.filter((row) => row.isExisting).map((row, index) => [row.id, initial[index]]));
        // 要素はファイルが変わったことを知らせないが、そのたびに data-multiple を付け直す
        return watch(element, { attributeFilter: ["data-multiple"] }, () => {
            const { files, setFiles, onExistingChange, onInvalidChange } = latest.current;
            const nextFiles = element.files.flatMap(({ file }) => file ?? []);
            if (!isSame(nextFiles, files))
                setFiles(nextFiles);
            const existing = element.files.flatMap(({ id }) => originals.get(id) ?? []);
            const isInvalid = element.errors.length > 0;
            const before = known.current;
            known.current = { existing, isInvalid };
            if (!isSame(existing, before.existing))
                onExistingChange?.(existing);
            if (isInvalid !== before.isInvalid)
                onInvalidChange?.(isInvalid);
        });
    }, [isReady, dropAreaSize, initial, latest]);
    useEffect(() => {
        if (!isReady)
            return;
        const element = upload.current;
        const rows = element.files.filter((row) => row.file);
        for (const row of rows)
            if (!files.includes(row.file))
                element.removeFile(row.id);
        const added = files.filter((file) => !rows.some((row) => row.file === file));
        if (added.length)
            element.addFiles(added);
    }, [isReady, dropAreaSize, files, revision]);
    const choose = (_jsxs("div", { className: "dads-file-upload__button-area", children: [_jsx(Button, { id: `${uid}-button`, variant: "outline", "aria-labelledby": cx(control?.labelId, `${uid}-button`), "aria-describedby": cx(`${uid}-selected`, `${uid}-errors`, control?.describedby, describedby), "data-js-select-button": true, children: "\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E" }), dropAreaSize !== "none" && (_jsxs(_Fragment, { children: [_jsx("span", { children: "\u307E\u305F\u306F\u3001" }), _jsx("span", { children: "\u3053\u306E\u30A8\u30EA\u30A2\u5185\u306B\u30C9\u30E9\u30C3\u30B0\uFF06\u30C9\u30ED\u30C3\u30D7" })] }))] }));
    return (_jsxs("dads-file-upload", { ...rest, ref: useMergedRef(upload, ref), className: cx("dads-file-upload", className), "max-files": maxFiles, "max-file-size": maxFileSize, "max-total-size": maxTotalSize, "data-drop-area-size": dropAreaSize === "viewport" ? undefined : "normal", children: [_jsx("input", { id: id ?? control?.id ?? `${uid}-input`, className: "dads-file-upload__input", type: "file", name: name, multiple: multiple, accept: accept, "data-js-input": true }), _jsx("div", { className: "dads-u-visually-hidden", "aria-live": "polite", "data-js-announcer": true }), _jsx("div", { className: "dads-u-visually-hidden", "aria-live": "assertive", "data-js-announcer-assertive": true }), _jsxs("div", { className: "dads-file-upload__inner", children: [dropAreaSize === "none" ? (choose) : (_jsx("div", { className: "dads-file-upload__drop-area", "data-js-drop-area": true, children: choose })), _jsx("p", { id: `${uid}-selected`, className: "dads-file-upload__select-summary", "data-js-select-summary": true }), _jsx("ul", { id: `${uid}-errors`, className: "dads-file-upload__error-messages", "data-js-error-messages": true }), _jsx("ul", { className: "dads-file-upload__file-list", hidden: !initial.length, "data-js-file-list": true, children: initial.map((file, index) => (_jsx(ExistingItem, { ...file }, index))) })] }), dropAreaSize === "viewport" && (_jsx("div", { className: "dads-file-upload__viewport-overlay", "data-js-viewport-overlay": true, hidden: true, children: _jsxs("div", { className: "dads-file-upload__viewport-overlay-message", children: [_jsx("span", { className: "dads-file-upload__viewport-overlay-label", "data-js-viewport-overlay-label": true, hidden: true }), _jsx("span", { children: "\u3053\u306E\u30A8\u30EA\u30A2\u5185\u306B\u30D5\u30A1\u30A4\u30EB\u3092" }), _jsx("span", { children: "\u30C9\u30E9\u30C3\u30B0\uFF06\u30C9\u30ED\u30C3\u30D7" })] }) })), _jsx("template", { "data-js-template": true, dangerouslySetInnerHTML: itemTemplate })] }, dropAreaSize));
}
