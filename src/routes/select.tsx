import { useState } from "react";
import { Select } from "#lib";
const areas = ["東京都", "大阪府", "福岡県"];

export default function Page() {
  const [area, setArea] = useState("大阪府");
  return (
    <>
      <Select
        aria-label="都道府県"
        value={area}
        onChange={(event) => setArea(event.currentTarget.value)}
      >
        {areas.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </Select>
      <button type="button" onClick={() => setArea("福岡県")}>
        福岡県にする
      </button>
      <output>{area}</output>
      {(["lg", "md", "sm"] as const).map((size) => (
        <Select key={size} size={size} aria-label={size}>
          <option>東京都</option>
        </Select>
      ))}
      <Select aria-label="エラー" aria-invalid="true">
        <option>選択してください</option>
      </Select>
      <Select aria-label="無効" disabled>
        <option>東京都</option>
      </Select>
    </>
  );
}
