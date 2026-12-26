Rodnya database lives in the Supabase project `rodnya` (ftpddueqemsuksoftzua).
- schema.sql: migration `rodnya_init` (trees, members, people, invites)
- migration `voices_and_translations`: recordings, private bucket `voices` (path `<tree_id>/<file>`), translations cache, translate_usage limits
- edge function `translate` (Google Translate; secret GOOGLE_TRANSLATE_API_KEY); 20k characters a day per person, 400k a month in total
The last two are stored in Supabase itself (Database > Migrations, Edge Functions).
