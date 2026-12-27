import { useState } from "react";
import { Button, ScrollShadow } from "#lib";
const cell = {
  flexShrink: 0,
  boxSizing: "border-box",
  border: "1px solid var(--lav-color-border)",
  background: "var(--lav-color-surface)",
  padding: "2.5rem 1rem",
  width: "8rem",
  textAlign: "center",
} as const;

export default function Page() {
  const [months, setMonths] = useState(12);
  return (
    <>
      <ScrollShadow>
        {Array.from({ length: months }, (_, i) => (
          <div key={i} style={cell}>
            {i + 1}月
          </div>
        ))}
      </ScrollShadow>
      <Button onClick={() => setMonths(months + 1)}>1か月足す</Button>
    </>
  );
}
