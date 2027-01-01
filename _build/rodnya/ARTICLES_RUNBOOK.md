# Rodnya: family history article, runbook
Runs every day. Goal: one new useful article at nikolayshcherbakov.com/rodnya/ in all 16 languages. Work in a full clone of `rr1979g-lab/nikolay-site` (no `--depth`; `git fetch --unshallow` if needed). Edit only `_build/…`; everything under `/rodnya/` is generated.
Languages: en ru uk he es pt fr de it tr id ar hi zh ja ko.

## 0. Catch up first
- `git pull --rebase origin main`.
- For EVERY article in `_build/rodnya/articles.json` make the missing language files `_build/rodnya/articles/<slug>/<lang>.json` (the first three articles start with ru and en only). Do not rewrite files that exist.

## 1. Topic
First `[ ]` line of `_build/rodnya/ARTICLES_PLAN.md`. If none is left, add a new everyday problem about family memory, not already covered.

## 2. Write ru and en
Copy the JSON keys from `_build/rodnya/articles/start-a-family-tree/ru.json`: title, description, lead, sections[{h,p[],list[],after[]}], faq[{q,a}]. Plain text only, no HTML or links.
- The title and the lead name the reader's own problem in plain words, as a familiar situation or question. No aphorisms, no clever statements.
- The body gives concrete steps, the end says how Rodnya helps in one short paragraph. 500–900 words, 3 FAQ.
- Write simply, for people aged 60 and over too. Short sentences, no hype, no dashes as a style.
- The English text is for English-speaking readers, not word for word.
- Facts: check every archive, website, law or price with a web search on the official page, and name only what you confirmed. Say which country it is about. If not confirmed, leave it out. No invented statistics, quotes, people or "a reader told us". No medical claims. War, loss and adoption: calm and respectful, no politics.
- What Rodnya can do (say nothing else): free; photos, stories, voice recordings; invite relatives by link; shows who is who to whom; GEDCOM import and export; poster; backup file; 16 languages; only members see the tree. Check `_build/rodnya/lang` and `app.html` if unsure.
- title ≤ 62 characters (zh ja ko ≤ 38); description 100–160 (zh ja ko 40–100).

## 3. Translate
The other 14 languages, natural, same keys and number of sections. Ukrainian from Russian, others from English. Local habits matter: examples of names and places may change. If sub-agents are available use up to 3 in parallel.

## 4. Picture
Add one entry to `_build/scenes/texts.json`: `{"id":"rodnya-<N>","theme":"rodnya","problem":"<scene in Russian, no faces>","solution":"<one short line>"}` with the next free N. Keep the file's indentation (1 space) so that the diff stays small. Commit and push ONLY that first: GitHub then makes `scenes/text/rodnya-<N>.jpg` in a few minutes. Pull until it appears (up to 15 minutes). Look at it: no faces, no odd hands or letters. If it is missing or bad, publish anyway; the cover is used instead (for a bad one leave out `pic`). Optional `"y"` 0..1 in articles.json moves the crop up or down.

## 5. Register, build, check
- Put `{"slug":"…","date":"<today>","pic":"rodnya-<N>"}` at the TOP of `_build/rodnya/articles.json`.
- `python3 _build/rodnya/build.py` (needs Pillow: `pip install pillow --break-system-packages`), then `python3 _build/check.py`. It must print `problems 0`; it takes a few minutes, so run it with a long timeout. If you can't get 0, don't push: `git checkout -- . && git clean -fd _build rodnya` and report.
- Mark the plan line `[x] (date)`. `git add -A && git commit -m "Rodnya article: <English title>"`, `git pull --rebase origin main`, `git push origin HEAD:main`. If a rebase conflicts in `/rodnya/`, rebuild instead of merging by hand.
- Wait until the new Russian address answers 200.

## 6. Report in Russian, short
First line «✅ Опубликовано везде» / «⚠ Опубликовано частично» / «❌ Не опубликовано», then the title and the links to the Russian and English pages, then only what went wrong and what Nikolay must do.
Do not post to social networks or anywhere outside this site.
