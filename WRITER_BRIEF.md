# Writer brief (shared by all lesson writers)

Project: `/Users/dmitrypetliak/Documents/Jarvis Agents/product-management-path-team/lead-6/pm-path`, an interactive course app "PM Path" for software engineers switching into product management. It is a fork of the Groundwork engine: each lesson is one JSON file of animated isometric whiteboard steps, a quiz and takeaways.

Read first, fully:
1. `WRITING_GUIDE.md`: audience, tone, the Shiftly running example and cast (block labels, kinds, icons), narration and scene rules.
2. `LESSON_SCHEMA.md`: the exact JSON format and validator rules. (It still mentions old Notely examples and old module names; the format rules are what matter. The callout type `claude-code` is now called `engineer`. Code blocks must use a language from: ts, tsx, js, jsx, sql, bash, json, http, env, yaml, toml, python, diff, text; use `text` for documents like spec snippets or interview scripts.)
3. Format examples to imitate (different subject, same quality bar): `../groundwork-ref/src/content/data/00-meet-notely.json` (course intro) and `../groundwork-ref/src/content/data/01-tables-rows-keys.json` (normal lesson).

Rules:
- Write only your own file in `src/content/foundations/`. Do not edit `module.json`, app code, `shared/`, `scripts/`, guides, or other lesson files.
- Run `npm run validate -- foundations` from the project folder and fix every error in YOUR file (errors in other files are other writers' work in progress; ignore them). Clear warnings in your file too, unless there is a real reason.
- Do not run `npm run build`, `npm run dev`, `npm run preview`, or git commands.
- Content must be correct and genuinely useful to an engineer becoming a PM: real practice, real frameworks credited by name, no invented real-world statistics.
- Done = your file passes the validator with zero errors and zero warnings, follows every narration rule (setup step first; one idea per step; "What changed" matches the diagram; at least one `engineer` callout; one realistic artifact in a `text` code block; 3 quiz scenarios with a `why` on every option; 3-5 takeaways).
- Reply with: the file path, the step titles, validator result, and anything you were unsure about. Keep it short.

Foundations module lessons (so you know your neighbours; do not overlap their core idea):
- 00 `meet-shiftly`: course intro. Shiftly, Rosa, Theo, the 1,200 cafés, your team (Lena, Omar), Priya, Marco, Support, and you, the new PM, ex-backend engineer. No problem to solve; a tour, like Meet Notely.
- 01 `what-a-pm-does`: the PM owns the "why" and the "what", the team owns the "how". Cagan's four risks: value, usability, feasibility, viability. Output vs owning results.
- 02 `problem-before-solution`: a feature request (Rosa: "add a group chat") hides a problem (shift swaps by text). Dig with "why" and past behaviour; separate problem, need and solution.
- 03 `outcomes-over-output`: "shipped" is not success. Output vs outcome vs impact; define the outcome metric before building (e.g. owner hours on the rota).
- 04 `the-product-trio`: PM, design and engineering lead discover and decide together; who has the final call on what; including engineers early; not writing the code yourself.
- 05 `decisions-under-uncertainty`: deciding with incomplete data; one-way vs two-way doors; writing down the bet; disagree and commit.
- 06 `first-90-days`: how a new PM ramps up: customers, data, business, team; the trap of going back to coding or becoming a ticket-writer; a first small win.
