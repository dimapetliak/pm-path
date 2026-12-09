# Module writer brief (shared by all module writers)

Project: `/Users/dmitrypetliak/Documents/Jarvis Agents/product-management-path-team/lead-6/pm-path`, an interactive course app "PM Path" for software engineers switching into product management. Each lesson is one JSON file of animated isometric whiteboard steps, a quiz and takeaways. Module 1 (`src/content/foundations/`) is finished and is the quality bar.

You own ONE module folder and write all of its lessons, one file at a time.

Read first, fully:
1. `WRITING_GUIDE.md`: audience, tone, the Shiftly running example and cast (block labels, kinds, icons), story facts, narration and scene rules.
2. `LESSON_SCHEMA.md`: the exact JSON format and validator rules. (It still mentions old Notely examples and old module names; the format rules are what matter. The callout type `claude-code` is now called `engineer`. Code blocks must use a language from: ts, tsx, js, jsx, sql, bash, json, http, env, yaml, toml, python, diff, text; use `text` for documents like spec snippets, scripts, plans.)
3. The finished module: `src/content/foundations/00-meet-shiftly.json` (intro to the cast) and `src/content/foundations/01-what-a-pm-does.json` (reference lesson). Skim the other foundations lessons' titles and story so you do not contradict them.

Story continuity (canon from Foundations; do not contradict):
- You are Shiftly's new PM, ex-backend engineer. Team: Lena (eng lead), Omar (designer). Manager: Priya (Head of Product). Marco: sales lead. Support team.
- 1,200 cafés at $49/month (about $59k MRR), churn about 4% a month. Rosa owns Rosa's Café (14 staff), spends about 3 hours a week on the rota. Theo is a barista using the phone app.
- Staff used to swap shifts by texting the owner; Foundations designed and shipped in-app swap requests with one-tap owner approval (adoption reached about 31%, target 60%).
- Marco's big prospect: Bean & Co, a 30-café coffee chain that wants payroll export.
- A competitor launched AI auto-scheduling; Shiftly decided to run a small AI beta behind a feature flag rather than a rebuild.
- Owners struggle to find "copy last week's rota" (your first small win).
You may add new story facts; keep them small and consistent across your lessons.

Rules:
- Write only files in your own module folder (`src/content/<your-module>/NN-slug.json`, starting at 01). Do not edit `module.json`, app code, `shared/`, `scripts/`, guides, or other modules.
- After each lesson run `npm run validate -- <your-module>` from the project folder and fix every error and warning in your files. If `npm` or `node` is too old or missing, run `export PATH="$HOME/.nvm/versions/node/v24.22.1/bin:$PATH"` first.
- Do not run `npm install`, `npm run build`, `npm run dev`, `npm run preview`, or git commands. Other writers work in parallel.
- Content must be correct and genuinely useful to an engineer becoming a PM: real practice, real frameworks and authors credited by name, no invented real-world statistics (invented Shiftly story numbers are fine).
- Each lesson: 8-10 steps, 8-12 minutes; setup step first; one idea per step; "What changed" matches the diagram and tiles; at least one `engineer` callout; one realistic artifact in a `text` code block; 3 scenario quiz questions with a `why` on every option and the correct answer in varied positions; 3-5 takeaways. Every block introduced in text when it first appears; at most 6 blocks per scene.
- Do not re-teach Foundations ideas (four risks, problem vs solution, outcomes vs output, trio, one-way/two-way doors, first 90 days); link to them in one line when useful.
- Done = all your lessons exist and `npm run validate -- <your-module>` shows 0 errors and 0 warnings for your folder.
- Reply with: the file list with step-title summaries (one line per lesson), the validator result, new story facts you introduced, and anything you were unsure about. Keep it short.

## Update round (Dec 2026 research)

You are updating existing lessons and adding new ones based on `/Users/dmitrypetliak/Documents/Jarvis Agents/product-management-path-team/lead-6/research/pm-2026-research.md`. Read its findings and the gap-list items assigned to you, and follow the sources it cites.
- Edit existing lessons in place (keep their `id`; you may rename the NN prefix to make room for a new lesson; ids, not file numbers, are what URLs and saved progress use).
- Real-world facts and numbers are allowed ONLY if they are in the research report with a source; attribute them in plain words ("Marty Cagan wrote in 2026…", "as of late 2026, one hiring-data analysis found…"). Skip anything the report marks [THIN] or [UNCERTAIN]. Never give legal advice: frame law as "check with legal".
- Keep each updated lesson within the limits (8-10 steps, at most 14; body word limits). Replace weaker steps rather than only appending. Update quiz and takeaways when the teaching changes.
- Keep story continuity with the rest of the course (read neighbouring lessons you touch).
- Done = assigned items applied, `npm run validate -- <module>` 0 errors 0 warnings for every module you touched. Reply with a short per-item list of what changed.
