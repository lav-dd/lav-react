import { useState } from "react";
import { type ComboboxOption, ComboboxSelect, FormControlLabel } from "#lib";
const areas: ComboboxOption[] = [
  { value: "hokkaido", label: "北海道", sortKey: "ほっかいどう" },
  { value: "tokyo", label: "東京都", sortKey: "とうきょうと" },
  { value: "osaka", label: "大阪府", sortKey: "おおさかふ" },
  { value: "okinawa", label: "沖縄県", sortKey: "おきなわけん", disabled: true },
];

export default function Page() {
  const [options, setOptions] = useState(areas);
  const [area, setArea] = useState("tokyo");
  const [many, setMany] = useState(["osaka"]);
  const [disabled, setDisabled] = useState(false);
  const [error, setError] = useState("");
  const [shown, setShown] = useState(true);
  const [sent, setSent] = useState("");
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(JSON.stringify([...new FormData(event.currentTarget)]));
        }}
      >
        {shown && (
          <FormControlLabel label="都道府県" error={error}>
            <ComboboxSelect
              name="area"
              options={options}
              disabled={disabled}
              value={area}
              onValueChange={setArea}
              style={{ width: "20rem" }}
            />
          </FormControlLabel>
        )}
        <FormControlLabel label="配送する地域">
          <ComboboxSelect
            name="many"
            options={areas}
            multiple
            controls
            value={many}
            onValueChange={setMany}
            style={{ width: "20rem" }}
          />
        </FormControlLabel>
        <button type="submit">送信</button>
        <button type="reset">リセット</button>
      </form>
      <output>
        {JSON.stringify({ area, many })} {sent}
      </output>
      <div>
        <button type="button" onClick={() => setArea("osaka")}>
          大阪府にする
        </button>
        <button type="button" onClick={() => setMany(["hokkaido", "tokyo"])}>
          2つにする
        </button>
        <button type="button" onClick={() => setArea("")}>
          空にする
        </button>
        <button
          type="button"
          onClick={() =>
            setOptions([...areas, { value: "kyoto", label: "京都府", sortKey: "きょうとふ" }])
          }
        >
          京都府を足す
        </button>
        <button type="button" onClick={() => setDisabled(!disabled)}>
          無効を切り替える
        </button>
        <button type="button" onClick={() => setError(error ? "" : "＊選んでください。")}>
          エラーを切り替える
        </button>
        <button type="button" onClick={() => setShown(!shown)}>
          表示を切り替える
        </button>
      </div>
      <ComboboxSelect
        aria-label="勘定科目"
        size="sm"
        required
        options={[
          {
            group: "旅費交通費",
            items: [
              { value: "train", label: "電車・バス" },
              { value: "taxi", label: "タクシー" },
            ],
          },
          {
            group: "通信費",
            items: [{ value: "phone", label: "電話", subLabel: "携帯電話を含む" }],
          },
        ]}
      />
    </>
  );
}
