import { Breadcrumb } from "#lib";
const items = [
  { label: "ホーム", href: "/" },
  { label: "設定", href: "/button" },
  { label: "通知" },
];

export default function Page() {
  return (
    <>
      <Breadcrumb items={items} home />
      <Breadcrumb items={items} label="今のページ" showLabel />
    </>
  );
}
