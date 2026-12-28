import { copyFile } from "node:fs/promises"
for (const prefix of ["out", "out/ar"]) {
  await copyFile(prefix + "/page-not-found/index.html", prefix + "/404.html")
}
