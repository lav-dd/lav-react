import { useState } from "react";
import { FileUpload, FormControlLabel } from "#lib";
const uploaded = [
  { name: "領収書_12月.pdf", size: 862_208 },
  { name: "商品の写真.jpg", size: 1_887_436 },
];

export default function Page() {
  const [files, setFiles] = useState<File[]>([]);
  const [existing, setExisting] = useState(uploaded);
  const [invalid, setInvalid] = useState(false);
  return (
    <>
      <FormControlLabel
        label="添付ファイル"
        requirement="optional"
        support="JPEG、PNG、PDF。3ファイルまで"
      >
        <FileUpload
          name="attachment"
          multiple
          accept=".jpg,.png,.pdf"
          maxFiles={3}
          maxFileSize="5MB"
          files={files}
          onFilesChange={setFiles}
          defaultExisting={uploaded}
          onExistingChange={setExisting}
          onInvalidChange={setInvalid}
        />
      </FormControlLabel>
      <output>
        {JSON.stringify({
          files: files.map((f) => f.name),
          existing: existing.map((f) => f.name),
          invalid,
        })}
      </output>
      <button type="button" onClick={() => setFiles([])}>
        選び直す
      </button>
      <FormControlLabel label="本人確認書類">
        <FileUpload dropAreaSize="none" />
      </FormControlLabel>
    </>
  );
}
