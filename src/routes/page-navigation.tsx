import { useState } from "react";
import { PageNavigation } from "#lib";

export default function Page() {
  const [page, setPage] = useState(1);
  return (
    <>
      <PageNavigation total={3} page={page} onPageChange={setPage} />
      <output>{page}ページ目</output>
      <PageNavigation total={10} defaultPage={5} variant="outline" size="md" label="注文のページ" />
    </>
  );
}
