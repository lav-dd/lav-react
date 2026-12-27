import { useState } from "react";
import { Button, NotificationBanner } from "#lib";

export default function Page() {
  const [open, setOpen] = useState(true);
  const [closed, setClosed] = useState(0);
  return (
    <>
      <Button onClick={() => setOpen(!open)}>保存の結果を切り替える</Button>
      <output>
        {open ? "出ている" : "閉じている"} {closed}
      </output>
      <NotificationBanner
        variant="success"
        heading="変更を保存しました"
        open={open}
        onOpenChange={setOpen}
        onClose={() => setClosed(closed + 1)}
      >
        <p>プロフィールに反映されています。</p>
      </NotificationBanner>
      {(["error", "warning", "info-1", "info-2"] as const).map((variant) => (
        <NotificationBanner
          key={variant}
          variant={variant}
          appearance="color-chip"
          heading="1月5日にメンテナンスを行います"
          closeButton={false}
          actions={<Button variant="outline">あとで</Button>}
        >
          <p>午前2時から4時まで利用できません。</p>
        </NotificationBanner>
      ))}
    </>
  );
}
