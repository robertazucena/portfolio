/* Gives Work and every project a page of its own (/work/, /work/<slug>/), with its own title, description, share picture and text, and writes sitemap.xml.
   Each page is index.html with the project already in it; script.js then takes over as usual.
   Run after ANY change to index.html or a project: node tools/pages.mjs <path to lib.mjs, which exports launch and sharp> */
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const { launch, sharp } = await import(pathToFileURL(path.resolve(process.argv[2])));
const ROOT = path.resolve(import.meta.dirname, "..") + "/", SITE = "https://robertazucena.com/", TODAY = new Date().toLocaleDateString("sv");
const index = fs.readFileSync(ROOT + "index.html", "utf8");
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const swap = (s, a, b) => { const n = typeof a === "string" ? s.split(a).length - 1 : (s.match(new RegExp(a.source, a.flags + "g")) || []).length; if (n !== 1) throw Error(`${n} matches for ${a}`); return s.replace(a, () => b); };
const meta = (s, key, v) => swap(s, new RegExp(`(?<=<meta ${key} content=")[^"]*`), esc(v));
const homeTitle = index.match(/<title>(.*?)<\/title>/)[1], homeText = index.match(/<meta name="description" content="([^"]*)/)[1];

function page({ url, up, title, text, image, alt, ld, body }) {
  let h = swap(index, '<html lang="en">', `<html lang="en" data-title="${homeTitle}" data-description="${homeText}">`);
  h = swap(h, '<base href="./">', `<base href="${up}">`);
  h = swap(h, /<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  for (const k of ['name="description"', 'property="og:description"', 'name="twitter:description"']) h = meta(h, k, text);
  for (const k of ['property="og:title"', 'name="twitter:title"']) h = meta(h, k, title);
  h = swap(h, /(?<=<link rel="canonical" href=")[^"]*/, SITE + url); h = meta(h, 'property="og:url"', SITE + url);
  if (image) { for (const k of ['property="og:image"', 'name="twitter:image"']) h = meta(h, k, SITE + image); h = meta(h, 'property="og:image:alt"', alt); h = meta(h, 'property="og:type"', "article"); h = h.replace(/<meta property="profile:.*\n/g, ""); }
  if (ld) h = swap(h, /(?<=<script type="application\/ld\+json">)[\s\S]*?(?=<\/script>)/, "\n" + JSON.stringify(ld).replace(/</g, "\\u003c") + "\n");
  /* Home stays hidden until someone goes there. The written-in project is for readers without scripts: hidden and lazy, or its pictures would hold up the fonts and scripts */
  if (body) { h = swap(h, '<main id="home">', '<main id="home" hidden>'); h = swap(h, '<main id="case" hidden></main>', `<main id="case">\n<script>document.getElementById("case").hidden=true</script>${body.replace(/ loading="(eager|lazy)"/g, "").replace(/<img /g, '<img loading="lazy" ')}</main>`); }
  fs.mkdirSync(ROOT + url, { recursive: true }); fs.writeFileSync(ROOT + url + "index.html", h);
}

const browser = await launch(), tab = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
/* keep the page as it is written, before the scripts change it */
await tab.addInitScript(() => { const p = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML"); Object.defineProperty(Element.prototype, "innerHTML", { ...p, set(v) { if (this.id === "case" && v) window.__made = v; p.set.call(this, v); } }); });
await tab.goto(pathToFileURL(ROOT + "index.html").href); await tab.waitForFunction(() => document.querySelectorAll("#workGrid [data-case]").length);
const slugs = await tab.evaluate(() => [...document.querySelectorAll("#workGrid [data-case]")].map(a => a.dataset.case));
fs.rmSync(ROOT + "work", { recursive: true, force: true }); fs.mkdirSync(ROOT + "assets/share", { recursive: true });
for (const slug of slugs) {
  await tab.goto("about:blank"); await tab.goto(pathToFileURL(ROOT + "index.html").href + "#" + slug); await tab.waitForFunction(() => window.__made);
  const d = await tab.evaluate(() => { const q = s => document.querySelector("#case section.k-hero " + s), i = q(".k-pic img"); return { body: window.__made, title: q(".k-ht").textContent, text: q(".k-hl p:last-child").textContent, photo: i.getAttribute("src"), alt: i.alt, pos: getComputedStyle(i).objectPosition }; });
  const image = `assets/share/${slug}.jpg`, m = await sharp(ROOT + d.photo).metadata(), w = Math.min(m.width, m.height * 1200 / 630) | 0, h = Math.min(m.height, w * 630 / 1200) | 0, [px, py] = d.pos.split(" ").map(v => parseFloat(v) / 100);
  await sharp(ROOT + d.photo).extract({ left: Math.round((m.width - w) * px), top: Math.round((m.height - h) * py), width: w, height: h }).resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile(ROOT + image);
  const url = `work/${slug}/`, author = { "@type": "Person", "@id": SITE + "#person", name: "Robert Azucena", url: SITE };
  page({ url, up: "../../", title: `${d.title} · Case study · Robert Azucena`, text: d.text, image, alt: d.alt || d.title, body: d.body, ld: { "@context": "https://schema.org", "@graph": [
    { "@type": "CreativeWork", "@id": SITE + url, url: SITE + url, name: d.title, headline: `${d.title}, case study`, description: d.text, image: SITE + image, inLanguage: "en", creator: author },
    { "@type": "BreadcrumbList", itemListElement: [["Home", ""], ["Work", "work/"], [d.title, url]].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })) }] } });
}
page({ url: "work/", up: "../", title: "Work · Robert Azucena", text: `All ${slugs.length} projects by Robert Azucena, senior UX and product design lead.` });
fs.writeFileSync(ROOT + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "work/", ...slugs.map(s => `work/${s}/`)].map(u => `  <url><loc>${SITE + u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`);
console.log(slugs.length + " project pages, /work/ and sitemap.xml"); process.exit(0);
