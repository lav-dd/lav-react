import { useState } from "react";
import { MenuListBox, MenuListBoxItem } from "#lib";
const star = (
  <svg
    className="dads-menu-list__tail-icon"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentcolor"
    aria-hidden="true"
  >
    <path d="m12 2 3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8 3-6.6Z" />
  </svg>
);

export default function Page() {
  const [selected, setSelected] = useState("まだ選ばれていません");
  return (
    <>
      <div className="sample-row" style={{ alignItems: "start", minHeight: "12rem" }}>
        <MenuListBox label="操作">
          {["編集", "複製", "削除"].map((label) => (
            <MenuListBoxItem key={label} label={label} onClick={() => setSelected(label)} />
          ))}
        </MenuListBox>
        <MenuListBox label="並べ替え" size="sm" appearance="filled" textWeight="bold">
          <MenuListBoxItem label="新しい順" />
          <MenuListBoxItem label="古い順" />
          <MenuListBoxItem label="おすすめ順" tailIcon={star} />
        </MenuListBox>
      </div>
      <output>{selected}</output>
    </>
  );
}
