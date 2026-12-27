# lav-react

紫色のデザインシステム[lav-css](https://github.com/lav-dd/lav-css)を、React 19のコンポーネントにしたものです。

見た目のCSSはlav-cssにあり、このリポジトリには置いていません。色や動きを変えるときはlav-cssを直します。見本は[lav-cssの一覧サイト](https://lav-dd.github.io/lav-css/)にあります。

## 使い方

npmには公開していないので、GitHubから入れます。lav-cssも一緒に入ります。

```sh
npm install github:lav-dd/lav-react
```

CSSはアプリで1回だけ読み込みます。Next.jsなら `app/layout.tsx`、Viteなら `src/main.tsx` に書きます。

```tsx
import "lav-react/fonts.css";
import "lav-react/lav.css";
```

あとは、使うページで読み込みます。

```tsx
import { Button } from "lav-react";

export default function Page() {
  return (
    <>
      <Button variant="outline" size="lg" type="submit">
        保存する
      </Button>
      <Button href="/settings">設定を開く</Button>
    </>
  );
}
```

ページの背景と文字色の付け方、ダークモード、対応ブラウザはlav-cssと同じです。[lav-cssのREADME](https://github.com/lav-dd/lav-css#readme)を見てください。

## プロパティの決まり

- 名前は、lav-cssの属性から `data-` を取ったものです。`data-size` は `size` になります。HTMLの属性と重なる2つは名前を変えていて、`data-type` は `variant`、`data-style` は `appearance` です。
- 見出しの文字は `heading`、見出しの段階は `headingLevel` で渡します。
- アイコンは中身に書き、lav-cssのクラス（`dads-button__icon` など）を付けます。
- `onClick` や `aria-label`、`ref` など、ほかの属性はそのままHTMLの要素に付きます。`className` は元のクラスに足されます。
- 開閉や選択の状態は、`open` と `onOpenChange` のように、値と「on＋名前＋Change」の組で渡します。最初の値だけを決めるなら `defaultOpen` を使います。

動く部品は、必要なlav-cssのスクリプトを自分で読み込みます。CDNの `lav.js` も読み込むと、同じスクリプトが2回動いてエラーになるので、読み込まないでください。

```tsx
import { useState } from "react";
import { Button, ModalDialog } from "lav-react";

export function DeleteDraft() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>下書きを削除</Button>
      <ModalDialog
        heading="下書きを削除しますか？"
        open={open}
        onOpenChange={setOpen}
        actions={<Button onClick={() => setOpen(false)}>削除する</Button>}
      >
        <p>削除した下書きは元に戻せません。</p>
      </ModalDialog>
    </>
  );
}
```

## リンク

コンポーネントの中のリンクは、そのままでは普通の `<a>` です。`LinkProvider` にルーターのリンクを渡すと、ページを読み直さずに移動します。Next.jsでは、`"use client"` を付けたファイルを1つ作ります。

```tsx
// app/links.tsx
"use client";

import Link from "next/link";
import { LinkProvider } from "lav-react";

export function Links({ children }: { children: React.ReactNode }) {
  return <LinkProvider component={Link}>{children}</LinkProvider>;
}
```

`app/layout.tsx` では、`<body>` の中身を `<Links>` で囲みます。

React Routerのリンクは `href` ではなく `to` を受け取るので、間に1つ挟みます。

```tsx
import { Link as RouterLink } from "react-router";
import { type LinkComponentProps, LinkProvider } from "lav-react";

const AppLink = ({ href, ...rest }: LinkComponentProps) => <RouterLink to={href} {...rest} />;

<LinkProvider component={AppLink}>{children}</LinkProvider>;
```

2枚以上の `Carousel` の画像に付けたリンクだけは、いつも普通の `<a>` です。lav-cssのスクリプトが画像を複製するためです。

## フォーム

入力欄は `FormControlLabel` の中に置きます。ラベル、補足、エラーの文が、読み上げでも入力欄と結び付きます。`error` に文を入れると、入力欄もエラーの表示になります。

```tsx
import { useState } from "react";
import { DatePicker, FormControlLabel, InputText } from "lav-react";

export function OrderForm() {
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [invalid, setInvalid] = useState(false);

  return (
    <>
      <FormControlLabel
        label="メールアドレス"
        requirement="required"
        support="確認のメールを送ります。"
      >
        <InputText type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </FormControlLabel>

      <FormControlLabel
        label="配送希望日"
        error={invalid ? "＊正しい日付を入力してください。" : ""}
        group
      >
        <DatePicker value={date} onValueChange={setDate} onInvalidChange={setInvalid} />
      </FormControlLabel>
    </>
  );
}
```

- `InputText`、`Textarea`、`Select`、`Checkbox`、`Radio` の `onChange` は、Reactの `<input>` と同じくイベントを受け取ります。`ComboboxSelect`、`Calendar`、`DatePicker` の `onValueChange` は値を受け取ります。
- `Radio`、`Checkbox`、`DatePicker` のように入力欄が2つ以上あるときは、`FormControlLabel` に `group` を付けます。
- `Calendar` と `DatePicker` の日付は `YYYY-MM-DD` の文字列です。

## 開発

```sh
npm install
npm run dev     # 見本のページを開く
npm run check   # 型を確かめる
npm run build   # distを作り直す
npm test        # Chromiumで動かして確かめる。初回は npx playwright install chromium
```

GitHubからそのまま入れられるように、`dist/` もコミットしています。`src/lib/` を変えたら `npm run build` を実行してください。

コンポーネントを足すときは、次の4つを書きます。

1. `src/lib/名前.tsx`。名前はlav-cssのクラス名から `dads-` を取ったもの（`dads-input-text` なら `InputText`）
2. `src/lib/index.ts` に1行。アルファベット順
3. `src/routes/クラス名.tsx` に見本。目次には自動で出る
4. `tests/クラス名.spec.ts` にテスト。見本のページを開いて確かめる

lav-cssのスクリプトは読み込んだ時点で `document` を使うので、サーバーでは動きません。`src/lib/internal/scripts.ts` の `useScripts()` で、画面に出たあとに読み込みます。

スクリプトがあとから書き換える属性（`aria-expanded` や `hidden`）は、最初の値だけをJSXに書き、変化は `watch()` で受け取ります。Reactからも書き換えると、画面と状態が食い違います。

使うlav-cssの版は `package.json` のコミット番号で固定しています。lav-cssを変えたら、番号を新しくします。

```sh
npm install github:lav-dd/lav-css#コミット番号
```

## ライセンス

[MIT](LICENSE)です。lav-cssに含まれるデジタル庁デザインシステムの著作権表示は、[lav-cssのTHIRD_PARTY_LICENSES.md](https://github.com/lav-dd/lav-css/blob/main/THIRD_PARTY_LICENSES.md)にあります。
