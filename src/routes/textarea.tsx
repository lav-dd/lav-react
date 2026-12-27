import { useState } from "react";
import { Textarea } from "#lib";

export default function Page() {
  const [memo, setMemo] = useState("こんにちは");
  return (
    <>
      <Textarea
        aria-label="メモ"
        cols={32}
        max={10}
        value={memo}
        onChange={(event) => setMemo(event.currentTarget.value)}
      />
      <button type="button" onClick={() => setMemo("")}>
        空にする
      </button>
      <output>{memo}</output>
      <form>
        <Textarea aria-label="感想" max={10} defaultValue="よい" />
        <button type="reset">感想を戻す</button>
      </form>
      <Textarea aria-label="エラー" aria-invalid="true" />
      <Textarea aria-label="無効" disabled defaultValue="入力できません" />
    </>
  );
}
