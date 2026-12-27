// distを空にして、CSSを写す。TypeScriptは、このあとtscが書き出す
import { cpSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
for (const name of ["fonts.css", "lav.css"]) cpSync(`src/lib/${name}`, `dist/${name}`);
