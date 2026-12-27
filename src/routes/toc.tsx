import { Toc } from "#lib";
const sections = [
  { id: "order", label: "注文について" },
  { id: "shipping", label: "配送について" },
  { id: "return", label: "返品について" },
];

export default function Page() {
  return (
    <>
      <div style={{ display: "flex", alignItems: "start", gap: "3rem" }}>
        <Toc
          border="solid"
          style={{ position: "sticky", top: "1rem" }}
          items={sections.map(({ id, label }) => ({ label, href: `#${id}` }))}
        />
        <div>
          {sections.map(({ id, label }) => (
            <section key={id} style={{ height: "90vh" }}>
              <h2 id={id}>{label}</h2>
              <p>くわしい内容が入ります。</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
