import { useState } from "react";
import { FormControlLabel, Radio } from "#lib";
const payments = [
  { value: "card", label: "クレジットカード" },
  { value: "bank", label: "銀行振込" },
  { value: "cash", label: "代金引換", disabled: true },
];

export default function Page() {
  const [payment, setPayment] = useState("card");
  return (
    <>
      <FormControlLabel label="支払い方法" group>
        {payments.map(({ value, label, disabled }) => (
          <Radio
            key={value}
            value={value}
            checked={payment === value}
            onChange={() => setPayment(value)}
            disabled={disabled}
          >
            {label}
          </Radio>
        ))}
      </FormControlLabel>
      <output>{payment}</output>
      <button type="button" onClick={() => setPayment("card")}>
        カードに戻す
      </button>
      {(["lg", "md", "sm"] as const).map((size) => (
        <Radio key={size} size={size} defaultChecked name={`size-${size}`}>
          {size}
        </Radio>
      ))}
      <Radio aria-invalid="true">エラー</Radio>
    </>
  );
}
