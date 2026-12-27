import { LanguageSelector } from "#lib";

export default function Page() {
  return (
    <>
      <LanguageSelector
        current="ja"
        languages={[
          { lang: "ja", label: "日本語", href: "/language-selector" },
          { lang: "en", label: "English", href: "/language-selector?en" },
          { lang: "ko", label: "한국어", href: "/language-selector?ko" },
        ]}
      />
    </>
  );
}
