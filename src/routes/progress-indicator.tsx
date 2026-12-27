import { useState } from "react";
import { Button, ProgressIndicator } from "#lib";

export default function Page() {
  const [value, setValue] = useState(20);
  const [active, setActive] = useState(true);
  return (
    <>
      <Button onClick={() => setValue(value + 40)}>進める</Button>
      <Button variant="outline" onClick={() => setActive(!active)}>
        表示を切り替える
      </Button>
      <ProgressIndicator
        label="アップロード中"
        shape="line"
        value={value}
        active={active}
        announce
      />
      <ProgressIndicator />
      <ProgressIndicator label="送信中" variant="inlined" />
    </>
  );
}
