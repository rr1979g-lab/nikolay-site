Pages in /rodnya/ are built: edit app.html or lang/*.txt here, then run `python3 _build/rodnya/build.py`. Never edit rodnya/**/index.html by hand.

Rodnya database lives in the Supabase project `rodnya` (ftpddueqemsuksoftzua).
- schema.sql: migration `rodnya_init` (trees, members, people, invites)
- migration `voices_and_translations`: recordings, private bucket `voices` (path `<tree_id>/<file>`), translations cache, translate_usage limits
- edge function `translate` (Google Translate; secret GOOGLE_TRANSLATE_API_KEY); 60k characters a day per person, 200k a month in total
The last two are stored in Supabase itself (Database > Migrations, Edge Functions).
