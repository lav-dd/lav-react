import { useState } from "react";
import { Button } from "#lib";

export default function Page() {
  const [count, setCount] = useState(0);
  return (
    <>
      {(["solid-fill", "outline", "text"] as const).map((variant) => (
        <div key={variant} className="sample-row">
          {(["lg", "md", "sm", "xs"] as const).map((size) => (
            <Button key={size} variant={variant} size={size}>
              保存する
            </Button>
          ))}
          <Button variant={variant} disabled>
            保存する
          </Button>
        </div>
      ))}
      <div className="sample-row">
        <Button onClick={() => setCount(count + 1)}>増やす</Button>
        <output>{count}</output>
      </div>
      <div className="sample-row">
        <Button href="/" variant="outline" className="my-link">
          一覧へ
        </Button>
        <Button href="/" variant="outline" disabled>
          無効のリンク
        </Button>
      </div>
    </>
  );
}
