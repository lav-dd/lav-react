import { useState } from "react";
import { Checkbox, SearchBox } from "#lib";

export default function Page() {
  const [word, setWord] = useState("");
  const [scope, setScope] = useState("");
  const [sent, setSent] = useState("");
  return (
    <>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(`${scope}:${word}`);
        }}
      >
        <SearchBox
          value={word}
          onChange={(event) => setWord(event.currentTarget.value)}
          scope={scope}
          onScopeChange={setScope}
          scopes={[
            { value: "", label: "すべて" },
            { value: "title", label: "件名" },
          ]}
          detail={<Checkbox size="sm">添付ファイルあり</Checkbox>}
        />
      </form>
      <output>{sent}</output>
      <SearchBox size="md" label="ヘルプを検索" />
      <SearchBox size="sm" label="社員を検索" />
    </>
  );
}
