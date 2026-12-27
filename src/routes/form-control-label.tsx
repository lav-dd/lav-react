import { useState } from "react";
import { FormControlLabel, InputText, Radio } from "#lib";

export default function Page() {
  const [error, setError] = useState("");
  return (
    <>
      <FormControlLabel
        label="氏名"
        requirement="required"
        support="本人確認書類と同じ表記で入力してください。"
        error={error}
      >
        <InputText autoComplete="off" />
      </FormControlLabel>
      <button type="button" onClick={() => setError(error ? "" : "＊氏名を入力してください。")}>
        エラーを切り替える
      </button>
      <FormControlLabel
        label="会員番号"
        status="編集不可"
        size="sm"
        htmlFor="member"
        direction="horizontal"
      >
        <InputText size="sm" defaultValue="A-1024" readOnly />
      </FormControlLabel>
      <FormControlLabel
        label="プラン"
        requirement="optional"
        support="あとから変えられます。"
        size="lg"
        group
      >
        <Radio defaultChecked value="free">
          無料
        </Radio>
        <Radio value="paid">有料</Radio>
      </FormControlLabel>
    </>
  );
}
