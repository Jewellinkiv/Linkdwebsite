import { readdir, readFile, writeFile } from "node:fs/promises";
const dir = new URL("../content/blog/", import.meta.url);
const articles = await Promise.all((await readdir(dir)).filter(file => file.endsWith(".json")).map(async file => JSON.parse(await readFile(new URL(file, dir), "utf8"))));
articles.sort((a,b) => Date.parse(a.publishAt) - Date.parse(b.publishAt));
const date = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", dateStyle: "full", timeStyle: "short" });
const rows = articles.map(a => `| ${date.format(new Date(a.publishAt))} | ${a.category} | [${a.title}](../content/blog/${a.slug}.json) | ${a.status} |`);
await writeFile(new URL("../docs/blog-release-calendar.md", import.meta.url), `# Linkd journal release calendar\n\nTimezone: America/Chicago. Publication is evaluated on every server request; scheduled articles become available at the listed instant without a rebuild or cron job. The first article is available at launch on December 1, 2026. Status scheduled means eligible once its date has arrived.\n\n| Release (Central) | Topic | Article source | State |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n`);
console.log(`${articles.length} articles; ${articles.reduce((sum,a) => sum + a.body.split(/\s+/).length,0)} words. Calendar written.`);
