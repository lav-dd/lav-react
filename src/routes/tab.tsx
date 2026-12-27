import { useState } from "react";
import { Button, Tab } from "#lib";
const tabs = [
  {
    id: "price",
    label: "料金",
    content: <p>月額800円です。年払いにすると、1か月分が無料になります。</p>,
  },
  {
    id: "payment",
    label: "支払い方法",
    content: <p>クレジットカードと口座振替に対応しています。</p>,
  },
  {
    id: "cancel",
    label: "解約",
    content: <p>設定の「契約」から、いつでも解約できます。</p>,
  },
];

export default function Page() {
  const [selected, setSelected] = useState("price");
  return (
    <>
      <Tab label="料金プラン" tabs={tabs} selected={selected} onSelectedChange={setSelected} />
      <output>{selected}</output>
      <Button variant="outline" onClick={() => setSelected("cancel")}>
        解約を開く
      </Button>
      <Tab label="Tabキーで移動するプラン" tabs={tabs} keys="tab" headingLevel={2} />
      <Tab label="左に並べたプラン" tabs={tabs} position="left" activation="manual" />
    </>
  );
}
