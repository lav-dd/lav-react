import { readdirSync } from "node:fs";
import { index, type RouteConfig, route } from "@react-router/dev/routes";

// 見本のページは、ファイルを足すだけで増える
const names = readdirSync(new URL("./routes", import.meta.url))
  .map((file) => file.replace(/\.tsx$/, ""))
  .filter((name) => name !== "home");

export default [
  index("routes/home.tsx"),
  ...names.map((name) => route(name, `routes/${name}.tsx`)),
] satisfies RouteConfig;
