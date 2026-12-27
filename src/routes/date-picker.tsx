import { useState } from "react";
import { DatePicker, FormControlLabel } from "#lib";

export default function Page() {
  const [value, setValue] = useState("2027-01-15");
  const [invalid, setInvalid] = useState(false);
  const [birthday, setBirthday] = useState("");
  return (
    <>
      <FormControlLabel
        label="配送希望日"
        requirement="required"
        error={invalid ? "＊正しい日付を入力してください。" : ""}
        group
      >
        <DatePicker
          name="delivery"
          min="2027-01-01"
          max="2027-12-31"
          value={value}
          onValueChange={setValue}
          onInvalidChange={setInvalid}
        />
      </FormControlLabel>
      <output>{JSON.stringify({ value, birthday })}</output>
      <button type="button" onClick={() => setValue("2027-03-01")}>
        3月1日にする
      </button>
      <FormControlLabel label="生年月日" group>
        <DatePicker variant="separated" calendar={false} onValueChange={setBirthday} />
      </FormControlLabel>
      {(["lg", "md", "sm"] as const).map((size) => (
        <DatePicker key={size} size={size} aria-label={size} />
      ))}
      <DatePicker disabled defaultValue="2027-01-15" />
      <DatePicker readOnly defaultValue="2027-01-15" />
    </>
  );
}
