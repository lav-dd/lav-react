import { useRef, useState } from "react";
import { InputText } from "#lib";

export default function Page() {
  const [name, setName] = useState("山田");
  const [count, setCount] = useState(1);
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      {(["lg", "md", "sm"] as const).map((size) => (
        <InputText key={size} size={size} aria-label={size} placeholder="山田 花子" />
      ))}
      <InputText aria-label="エラー" aria-invalid="true" defaultValue="山田" />
      <InputText aria-label="編集不可" readOnly defaultValue="山田 花子" />
      <InputText aria-label="無効" disabled defaultValue="山田 花子" />
      <InputText
        ref={input}
        aria-label="氏名"
        value={name}
        onChange={(event) => setName(event.currentTarget.value)}
      />
      <InputText
        aria-label="個数"
        type="number"
        min="1"
        defaultValue={count}
        onChange={(event) => setCount(event.currentTarget.valueAsNumber)}
      />
      <output>{JSON.stringify({ name, count })}</output>
      <button type="button" onClick={() => setName("佐藤")}>
        佐藤にする
      </button>
      <button type="button" onClick={() => input.current?.focus()}>
        氏名へ移動
      </button>
    </>
  );
}
