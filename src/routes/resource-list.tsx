import { useState } from "react";
import { ResourceList } from "#lib";
const icon = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentcolor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <path d="M6 3h8l4 4v14H6zM13.5 3v4.5H18M9 12h6M9 16h6" />
  </svg>
);

const action = (
  <button className="dads-resource-list__action-button" type="button" aria-label="メニュー">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
      <circle cx="12" cy="4.5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19.5" r="1.5" />
    </svg>
  </button>
);

export default function Page() {
  const [checked, setChecked] = useState(false);
  const [address, setAddress] = useState("home");
  return (
    <>
      <ResourceList
        href="/"
        heading="12月の請求書"
        label="注文番号 1042"
        support="12月20日に発行"
        sub="240KB"
        icon={icon}
        action={action}
      />
      <ResourceList href="/button" heading="11月の領収書" appearance="list" whole={false} />
      <ResourceList
        select="checkbox"
        heading="10月の領収書"
        support="10月31日に発行"
        checked={checked}
        onChange={(event) => setChecked(event.currentTarget.checked)}
      />
      <ResourceList select="checkbox" heading="9月の領収書" disabled />
      <output>{checked ? "選んだ" : "選んでいない"}</output>
      {[
        ["home", "自宅"],
        ["office", "会社"],
      ].map(([value, heading]) => (
        <ResourceList
          key={value}
          select="radio"
          name="address"
          value={value}
          heading={heading!}
          checked={address === value}
          onChange={() => setAddress(value!)}
        />
      ))}
      <p>
        お届け先: <span data-testid="address">{address}</span>
      </p>
    </>
  );
}
