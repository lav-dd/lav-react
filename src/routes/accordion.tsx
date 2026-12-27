import { useState } from "react";
import { Accordion } from "#lib";

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div style={{ width: "100%" }}>
        <Accordion heading="送料はいくらですか？" open={open} onOpenChange={setOpen}>
          全国一律500円です。5,000円以上の注文では無料になります。
        </Accordion>
        <Accordion heading="返品できますか？" headingLevel={4} defaultOpen backLink>
          届いてから14日以内なら返品できます。未使用のものに限ります。
        </Accordion>
      </div>
      <output>{open ? "開いている" : "閉じている"}</output>
      <Accordion heading="閉じたままにする" open={false}>
        openを変えなければ、押しても開きません。
      </Accordion>
    </>
  );
}
