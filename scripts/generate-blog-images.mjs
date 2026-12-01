import { readdir, readFile, mkdir } from "node:fs/promises";
import sharp from "sharp";
const dir = new URL("../content/blog/", import.meta.url);
const out = new URL("../public/assets/blog/", import.meta.url);
await mkdir(out, { recursive: true });
const escape = text => text.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
for (const file of (await readdir(dir)).filter(file => file.endsWith(".json"))) {
  const article = JSON.parse(await readFile(new URL(file, dir), "utf8"));
  const lines = []; let line = "";
  for (const word of article.title.split(" ")) { if (`${line} ${word}`.trim().length > 31) { lines.push(line); line = word; } else line = `${line} ${word}`.trim(); }
  if (line) lines.push(line);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#10213a"/><stop offset="1" stop-color="#285b93"/></linearGradient></defs><rect width="1200" height="630" fill="url(#b)"/><path d="M1000 0L1200 0L1200 630L760 630Z" fill="#ffffff" opacity=".035"/><rect x="65" y="74" width="48" height="5" rx="2" fill="#e3bf83"/><text x="65" y="126" fill="#dfc18e" font-family="Arial,sans-serif" font-size="20" font-weight="700" letter-spacing="3">THE LINKD JOURNAL · ${escape(article.category.toUpperCase())}</text>${lines.map((l,i)=>`<text x="65" y="${225+i*68}" fill="white" font-family="Arial,sans-serif" font-size="54" font-weight="700" letter-spacing="-1.5">${escape(l)}</text>`).join("")}<path d="M65 536H1135" stroke="#ffffff" opacity=".2"/><text x="65" y="585" fill="white" font-family="Arial,sans-serif" font-size="28" font-weight="700">Linkd</text><text x="1135" y="581" fill="#cfdded" font-family="Arial,sans-serif" font-size="20" text-anchor="end">Practical guides for connected jewelry retail</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(new URL(`${article.slug}.png`,out).pathname);
}
console.log("Generated 30 article sharing images.");
