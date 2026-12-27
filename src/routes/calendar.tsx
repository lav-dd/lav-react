import { useState } from "react";
import { Calendar } from "#lib";

export default function Page() {
  const [value, setValue] = useState("2027-01-15");
  const [max, setMax] = useState("2027-03-20");
  return (
    <>
      <Calendar min="2027-01-10" max={max} value={value} onValueChange={setValue} />
      <output>{value}</output>
      <button type="button" onClick={() => setValue("2027-02-03")}>
        2月3日にする
      </button>
      <button type="button" onClick={() => setMax("2027-04-30")}>
        4月まで広げる
      </button>
    </>
  );
}
