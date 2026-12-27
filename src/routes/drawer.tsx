import { useState } from "react";
import { Drawer, HamburgerMenuButton, MenuList, MenuListItem } from "#lib";

export default function Page() {
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  return (
    <>
      <HamburgerMenuButton onClick={() => setLeft(true)} />
      <Drawer open={left} onOpenChange={setLeft}>
        <MenuList>
          <MenuListItem label="ホーム" href="/drawer" current />
          <MenuListItem label="注文">
            <MenuListItem label="注文履歴" href="/menu-list" />
            <MenuListItem label="領収書" href="/menu-list" />
          </MenuListItem>
          <MenuListItem label="お知らせ" href="/drawer?news" />
        </MenuList>
      </Drawer>
      <HamburgerMenuButton label="右から開く" onClick={() => setRight(true)} />
      <Drawer placement="right" heading="設定" open={right} onOpenChange={setRight}>
        <MenuList>
          <MenuListItem label="プロフィール" href="/drawer" />
        </MenuList>
      </Drawer>
    </>
  );
}
