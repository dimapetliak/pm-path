# Russian translation brief (shared by all translators)

Project: `/Users/dmitrypetliak/Documents/Jarvis Agents/product-management-path-team/lead-6/pm-path`, the PM Path course (engineers moving into product management). English lessons live in `src/content/<module>/`. You write the Russian twin of ONE module in `src/content-ru/<module>/`, same file names.

Read first: `WRITING_GUIDE.md` (audience, tone, rules) and `LESSON_SCHEMA.md` (format and limits). Then translate each file of your module, one at a time.

## What to copy unchanged
Every `id` (lesson, node, edge, zone, metric), `order`, `color`, `icon`, `kind`, `shape`, `status`, `tone`, coordinates, `route`, `style`, `arrow`, `packet`, `extends`, `remove`, `chapter`, `level`, `minutes`, `correct`, code `language`, metric values that are numbers, and the step/quiz structure and order. Do not add or remove steps, nodes, edges, options or takeaways.

## What to translate
Everything a learner reads: module `title`/`summary`; lesson `title`, `summary`, `youWillLearn`, `glossary` (keys AND definitions), step `title`, `body`, `changes`, `callout.title`/`text`, `code.code` (artifacts: translate the prose; in SQL/code keep identifiers, translate comments), `code.filename`/`caption`, scene `caption`, node `label`, `pill` text, edge `label`, zone `label`, metric `label`/`unit` and string values, quiz `question`/`text`/`why`, `takeaways`.

## Hard rules (the validator enforces them)
- Node label: at most 2 words and 16 characters. Pills at most 12, edge labels 2 words/14, metric labels 16, units 6, string metric values 10. Russian runs long: pick short words ("Бэклог", "Аналитика", "Поддержка", "Кафе"), drop words, or use a short form. Never exceed.
- `changes` lines must name each new or removed block by its translated `label`, and each changed metric by its translated metric `label`, exactly as spelled there.
- `<span class="term">…</span>` text must match a glossary key (case-insensitive); use `data-term="ключ"` for other word forms (Russian cases!). Most terms will need `data-term`.
- Body at most 2 paragraphs and 75 words (aim ≤ 60), callouts ≤ 45 words. Russian word counts are usually lower; fine.
- Keep inline HTML tags as in English (`<b>`, `<em>`, `<code>`, term spans). Escape quotes inside JSON.
- Validate after every file: `export PATH="$HOME/.nvm/versions/node/v24.22.1/bin:$PATH"; npm run validate -- --lang=ru <module>` from the project folder. Fix every error and warning in your files. The validator also measures the diagram layout; if a longer Russian label collides, shorten the label (do not move nodes).

## Style
- Natural, modern Russian for a tech audience, addressed with «ты» (informal), short sentences, same calm explain-it-simply tone. No calques, no bureaucratese.
- Use the Russian term in use in tech companies, and give the English term in parentheses the first time it matters in a lesson, because the learner will meet it at work: «гипотеза», «бэклог», «дорожная карта (roadmap)», «метрика North Star», «OKR», «PRD», «A/B-тест», «удержание (retention)», «отток (churn)», «JTBD», «дерево возможностей (opportunity solution tree)», «стейкхолдеры», «продуктовое трио», «эвалы (evals)».
- Typography: «ёлочки» for quotes, em dash —, non-breaking feel; numbers like `1 200`, `$49`, `4%`.
- Names: Rosa → Роза, Theo → Тео, Lena → Лена, Omar → Омар, Priya → Прия, Marco → Марко, Sam → Сэм, Kenji → Кэндзи, Ines → Инес, Dani → Дани, Ana → Ана, Jonah → Джона, Mia → Миа. Keep Shiftly, Bean & Co, Harbor Bakery, product/tool names (Claude Code, Cursor) and author/book names in Latin (Marty Cagan → Марти Каган is fine in prose; book titles stay in English).
- Block labels for the cast: You → «Ты», Cafés → «Кафе» (crowd labels like «1 200 кафе»), Support → «Поддержка», Backlog → «Бэклог», Roadmap → «Роадмап», Analytics → «Аналитика», Competitor → «Конкурент». Use the same labels in every lesson.

## Rules
- Write only `src/content-ru/<your-module>/`. Do not edit English files, app code, `shared/`, `scripts/` or other modules. No `npm install`, build, dev, preview or git.
- Done = every English file in your module has a Russian twin (plus `module.json`), and `npm run validate -- --lang=ru <module>` shows 0 errors and 0 warnings.
- Reply briefly: files done, validator result, any label you had to shorten oddly or term you were unsure about.

## Addendum (lead, after first module)
- Crowd labels: write numbers WITHOUT a space in labels so they stay 2 words: «1200 кафе», «50 кафе». (In body text keep «1 200».)
- Guardrail metric = «защитная метрика (guardrail)» everywhere; counter-metric = «контрметрика» only if the English says counter-metric.
- Aha moment = «aha-момент». Logo churn = «отток клиентов», revenue churn = «отток выручки».
