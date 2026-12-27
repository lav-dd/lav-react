import { useState } from "react";
import { Checkbox, FormControlLabel } from "#lib";
const days = ["月", "火", "水"];

export default function Page() {
  const [agreed, setAgreed] = useState(false);
  const [selected, setSelected] = useState(["火"]);
  return (
    <>
      <Checkbox checked={agreed} onChange={(event) => setAgreed(event.currentTarget.checked)}>
        利用規約に同意する
      </Checkbox>
      <Checkbox
        checked={selected.length === days.length}
        indeterminate={selected.length > 0 && selected.length < days.length}
        onChange={(event) => setSelected(event.currentTarget.checked ? days : [])}
      >
        すべて
      </Checkbox>
      <FormControlLabel label="曜日" group>
        {days.map((day) => (
          <Checkbox
            key={day}
            checked={selected.includes(day)}
            onChange={(event) =>
              setSelected(
                event.currentTarget.checked
                  ? [...selected, day]
                  : selected.filter((item) => item !== day),
              )
            }
          >
            {day}
          </Checkbox>
        ))}
      </FormControlLabel>
      <output>{JSON.stringify({ agreed, selected })}</output>
      {(["lg", "md", "sm"] as const).map((size) => (
        <Checkbox key={size} size={size} defaultChecked>
          {size}
        </Checkbox>
      ))}
      <FormControlLabel label="エラー" error="＊1つ以上選んでください。" group>
        <Checkbox>選択肢</Checkbox>
      </FormControlLabel>
      <Checkbox defaultChecked disabled>
        無効
      </Checkbox>
    </>
  );
}
