// Daily Gemini background scenes (9:16, no faces) for Nikolay's social posts.
// Runs in GitHub Actions (.github/workflows/daily-scenes.yml). Takes the next PER_DAY themes
// from themes.json (rotating by day), makes one scene per theme, saves JPGs to
// scenes/<theme>/<YYYY-MM-DD>.jpg, keeps the newest KEEP per theme and rewrites scenes/manifest.json.
// Publishing runs then download https://nikolayshcherbakov.com/scenes/... without any GitHub access.
// TEXT SCENES (user's request 2027-01-01): also makes TEXT_PER_DAY scenes for Nikolay's own short-video
// problem texts (_build/scenes/texts.json) — one picture per phrase, showing that exact life moment,
// saved once as scenes/text/<id>.jpg and kept (delete a file to have it made again). Manifest: texts.<id>.
// Secret: GEMINI_API_KEY.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

// a push of texts.json only makes text pictures (12 at once), no theme scenes
const PUSH = process.env.EVENT === "push";
const PER_DAY = PUSH ? 0 : Number(process.env.PER_DAY || 6);
const TEXT_PER_DAY = PUSH ? 12 : Number(process.env.TEXT_PER_DAY || 6);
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

async function gemini(text) {
  const r = await fetchRetry(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text }] }],
      generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: "9:16" } },
    }),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${JSON.stringify(data?.error ?? {}).slice(0, 200)}`);
  const part = (data?.candidates?.[0]?.content?.parts ?? []).find((x) => x.inlineData?.data);
  if (!part) throw new Error("no image returned");
  return part;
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

// text scenes: phrases that have no picture yet, text 1 of every app first, then text 2, …
const TEXT_HINT =
  "Realistic photo that instantly shows this everyday situation, as the first frame of a short ad, " +
  "so a viewer recognises the problem at a glance without any words. Show the concrete moment literally " +
  "(real home, street or office, ordinary people, natural light). The situation, in Russian: ";
const { texts } = JSON.parse(readFileSync("_build/scenes/texts.json", "utf8"));
const order = (t) => Number(String(t.id).match(/-(x?)(\d+)$/)?.[2] ?? 9) + (/-x\d+$/.test(t.id) ? 0.5 : 0);
const missing = texts.filter((t) => !existsSync(`scenes/text/${t.id}.jpg`)).sort((a, b) => (b.prio ?? 0) - (a.prio ?? 0) || order(a) - order(b)); // prio: a set Nikolay asked to have at once
let tok = 0;
const tTodo = missing.slice(0, PUSH ? Math.max(TEXT_PER_DAY, missing.filter((t) => t.prio).length) : TEXT_PER_DAY);
for (const t of tTodo) {
  try {
    const part = await gemini(TEXT_HINT + "«" + (t.scene || t.problem) + "»." + STYLE);
    mkdirSync("scenes/text", { recursive: true });
    const tmp = `/tmp/text-${t.id}.png`;
    writeFileSync(tmp, Buffer.from(part.inlineData.data, "base64"));
    execFileSync("convert", [tmp, "-resize", "1080x1920^", "-gravity", "center", "-extent", "1080x1920", "-quality", "85", `scenes/text/${t.id}.jpg`]);
    console.log(`text ${t.id}: ok`);
    tok++;
  } catch (e) {
    console.log(`text ${t.id}: FAILED ${e.message ?? e}`);
  }
}
console.log(`text scenes ${tok}/${tTodo.length}, still without a picture: ${missing.length - tok}`);

// prune + manifest
const manifest = { updated: new Date().toISOString(), base: "https://nikolayshcherbakov.com/scenes/", themes: {} };
for (const theme of names) {
  const dir = `scenes/${theme}`;
  if (!existsSync(dir)) continue;
  const files = readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort().reverse();
  files.slice(KEEP).forEach((f) => rmSync(`${dir}/${f}`));
  manifest.themes[theme] = files.slice(0, KEEP).map((f) => `${theme}/${f}`);
}
manifest.texts = {};
for (const t of texts) if (existsSync(`scenes/text/${t.id}.jpg`)) manifest.texts[t.id] = { path: `text/${t.id}.jpg`, problem: t.problem };
writeFileSync("scenes/manifest.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`generated ${ok}/${todays.length}`);
if (!ok && !tok && todays.length + tTodo.length) process.exit(1);
