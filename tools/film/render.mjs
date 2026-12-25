// Draws the "Brief to working product" film: node tools/film/render.mjs <lib.mjs with launch()> <wide|tall> <folder for the frames>
// then: ffmpeg -framerate 60 -i <folder>/%04d.jpg -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -tune animation -crf 28 -g 180 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -an assets/film/process-<cut>.mp4
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const [, , lib, cut, out] = process.argv, { launch } = await import(pathToFileURL(path.resolve(lib))), tall = cut === "tall", FRAMES = 18 * 60;
fs.mkdirSync(out, { recursive: true }); let next = 0;
await Promise.all(Array.from({ length: 5 }, async () => {
  const b = await launch(), p = await b.newPage({ viewport: tall ? { width: 432, height: 540 } : { width: 1200, height: 600 }, deviceScaleFactor: tall ? 2.5 : 2 });
  await p.goto(new URL("film.html", import.meta.url).href + (tall ? "#tall" : "")); await p.waitForFunction("window.OK");
  for (let i; (i = next++) < FRAMES;) { await p.evaluate(t => seek(t), i / 60); await p.screenshot({ path: path.join(out, String(i).padStart(4, "0") + ".jpg"), type: "jpeg", quality: 96 }); }
  await b.close();
}));
