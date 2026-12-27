import { useState } from "react";
import { FormControlLabel, SwitchMode, SwitchOnOff } from "#lib";

export default function Page() {
  const [notify, setNotify] = useState(true);
  const [view, setView] = useState("list");
  const [sent, setSent] = useState("");
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(JSON.stringify([...new FormData(event.currentTarget)]));
        }}
      >
        <FormControlLabel label="メール通知" support="返信が付いたときに届きます。">
          <SwitchOnOff name="notify" checked={notify} onCheckedChange={setNotify} />
        </FormControlLabel>
        <button type="submit">送信</button>
      </form>
      <SwitchOnOff aria-label="無効" defaultChecked disabled />
      <SwitchMode
        value={view}
        onValueChange={setView}
        options={[
          { value: "list", label: "リスト" },
          { value: "map", label: "地図" },
        ]}
      />
      <output>
        {String(notify)} {view} {sent}
      </output>
    </>
  );
}
