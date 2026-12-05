import { chromium } from "playwright-core";
import { pathToFileURL } from "url";
import path from "path";
const [out, ...ts] = process.argv.slice(2); const times = ts.map(Number);
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 720, height: 720 } });
const errs=[]; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => { if (m.type()==="error") errs.push(m.text()); });
await p.goto(pathToFileURL(path.resolve("index.html")).href+(process.env.Q||"")); await p.evaluate(() => window.ready);
const imgs = [];
for (const t of times) { await p.evaluate((t) => window.draw(t), t); imgs.push((await p.screenshot({ type: "jpeg", quality: 80 })).toString("base64")); }
const cols = times.length > 4 ? 3 : 2, w = 360;
const q = await b.newPage({ viewport: { width: cols * (w + 6), height: 400 } });
await q.setContent(`<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:6px;width:${cols*(w+6)}px">${imgs.map((d,i)=>`<div style="position:relative"><img src="data:image/jpeg;base64,${d}" width="${w}"><span style="position:absolute;left:4px;top:2px;color:#f0f;font:bold 14px sans-serif">${times[i]}</span></div>`).join("")}</body>`);
await q.screenshot({ path: out, fullPage: true });
console.log(errs.length ? "ERR " + errs.join("\n") : "ok");
await b.close();
