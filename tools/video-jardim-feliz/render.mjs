import { chromium } from "playwright-core";
import { pathToFileURL } from "url";
import { spawn } from "child_process";
import path from "path";
const FPS = 30, T = Number(process.env.T||50), N = FPS * T;
const ff = spawn("C:/Users/lucas/AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe", ["-y","-f","image2pipe","-framerate",String(FPS),"-i","-","-c:v","libx264","-preset","slow","-crf","16","-pix_fmt","yuv420p","-profile:v","high","-movflags","+faststart","-an",process.env.OUT||"out.mp4"], { stdio: ["pipe","inherit","inherit"] });
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 720, height: 720 } });
await p.goto(pathToFileURL(path.resolve("index.html")).href+(process.env.Q||"")); await p.evaluate(() => window.ready);
for (let i = 0; i < N; i++) {
  await p.evaluate((t) => window.draw(t), i / FPS);
  const buf = await p.screenshot({ type: "png" });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
  if (i % 120 === 0) console.log("frame", i, "/", N);
}
ff.stdin.end(); await new Promise(r => ff.on("close", r)); await b.close(); console.log("DONE");
