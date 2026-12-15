// Daily Gemini background scenes (9:16, no faces) for Nikolay's social posts.
// Runs in GitHub Actions (.github/workflows/daily-scenes.yml). Takes the next PER_DAY themes
// from themes.json (rotating by day), makes one scene per theme, saves JPGs to
// scenes/<theme>/<YYYY-MM-DD>.jpg, keeps the newest KEEP per theme and rewrites scenes/manifest.json.
// Publishing runs then download https://nikolayshcherbakov.com/scenes/... without any GitHub access.
// Secret: GEMINI_API_KEY.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const PER_DAY = Number(process.env.PER_DAY || 6);
const KEEP = 8;
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_IMAGE_MODEL || "gemini-3.1-flash-image";
const STYLE =
  " Professional cinematic photograph, vertical 9:16, rich light and depth, shallow depth of field, " +
  "space for large text in the upper third. No text, no letters, no logos, no watermarks, no brand names. " +
  "No visible faces: people only as silhouettes, hands, or seen from behind. Nothing sexual, violent or medical.";

if (!key) throw new Error("GEMINI_API_KEY is not set (add it in repo Settings → Secrets → Actions)");

async function fetchRetry(url, opts, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(90000) });
      if ((r.status === 429 || r.status >= 500) && i < tries) throw new Error(`HTTP ${r.status}`);
      return r;
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise((res) => setTimeout(res, 3000 * 2 ** (i - 1)));
    }
  }
}

const { themes } = JSON.parse(readFileSync("_build/scenes/themes.json", "utf8"));
const names = Object.keys(themes);
const today = new Date().toISOString().slice(0, 10);
const dayIndex = Math.floor(Date.now() / 86400000);
const only = (process.env.THEMES || "").split(",").map((s) => s.trim()).filter(Boolean);
const todays = only.length
  ? only.filter((t) => themes[t])
  : Array.from({ length: Math.min(PER_DAY, names.length) }, (_, i) => names[(dayIndex * PER_DAY + i) % names.length]);

let ok = 0;
for (const theme of todays) {
  const dir = `scenes/${theme}`;
  const out = `${dir}/${today}.jpg`;
  if (existsSync(out)) { console.log(`${theme}: already done today`); continue; }
  try {
    const r = await fetchRetry(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: themes[theme] + "." + STYLE }] }],
        generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: "9:16" } },
      }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(`Gemini ${r.status}: ${JSON.stringify(data?.error ?? {}).slice(0, 200)}`);
    const part = (data?.candidates?.[0]?.content?.parts ?? []).find((x) => x.inlineData?.data);
    if (!part) throw new Error("no image returned");
    mkdirSync(dir, { recursive: true });
    const tmp = `/tmp/${theme}.png`;
    writeFileSync(tmp, Buffer.from(part.inlineData.data, "base64"));
    // 1080x1920 JPG, ~300 KB
    execFileSync("convert", [tmp, "-resize", "1080x1920^", "-gravity", "center", "-extent", "1080x1920", "-quality", "85", out]);
    console.log(`${theme}: ok`);
    ok++;
  } catch (e) {
    console.log(`${theme}: FAILED ${e.message ?? e}`);
  }
}

// prune + manifest
const manifest = { updated: new Date().toISOString(), base: "https://nikolayshcherbakov.com/scenes/", themes: {} };
for (const theme of names) {
  const dir = `scenes/${theme}`;
  if (!existsSync(dir)) continue;
  const files = readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort().reverse();
  files.slice(KEEP).forEach((f) => rmSync(`${dir}/${f}`));
  manifest.themes[theme] = files.slice(0, KEEP).map((f) => `${theme}/${f}`);
}
writeFileSync("scenes/manifest.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`generated ${ok}/${todays.length}`);
if (!ok && todays.length) process.exit(1);
