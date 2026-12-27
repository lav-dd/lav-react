import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",
  // 見本のページを、サーバーで描いたHTMLとして書き出す
  ssr: false,
  prerender: true,
} satisfies Config;
