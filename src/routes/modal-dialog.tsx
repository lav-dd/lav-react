import { useState } from "react";
import { Button, ModalDialog } from "#lib";

export default function Page() {
  const [open, setOpen] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [closed, setClosed] = useState(0);
  return (
    <>
      <Button onClick={() => setOpen(true)}>下書きを削除</Button>
      <p>
        閉じた回数: <output>{closed}</output>
      </p>
      <ModalDialog
        heading="下書きを削除しますか？"
        open={open}
        onOpenChange={setOpen}
        onClose={() => setClosed(closed + 1)}
        actions={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button onClick={() => setOpen(false)}>削除する</Button>
          </>
        }
      >
        <p>削除した下書きは元に戻せません。</p>
        <input type="file" aria-label="添付ファイル" />
      </ModalDialog>
      <Button variant="outline" onClick={() => setFixed(true)}>
        利用規約を読む
      </Button>
      <ModalDialog
        heading="利用規約の変更"
        width="36rem"
        scroll="inner"
        open={fixed}
        onOpenChange={setFixed}
        actions={<Button onClick={() => setFixed(false)}>同意する</Button>}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>料金を変更するときは、30日前までにメールで連絡します。</p>
        ))}
      </ModalDialog>
    </>
  );
}
