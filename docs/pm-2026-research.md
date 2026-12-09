# Product management in late 2026: research for the PM Path course

Prepared 9 December 2026. Scope: what changed in PM work, AI PM practice, hiring and interviews, and the engineer-to-PM switch, weighted to 2025-2026 sources. Every claim has a URL and a publication date. Access dates are 9 Dec 2026 unless noted.

## How this was researched, and its limits

- **The built-in WebSearch and WebFetch tools failed in this session** (the configured model was unavailable). I read sources directly instead: public publisher pages and their RSS feeds (SVPG, Product Talk, Hamel Husain, Aakash Gupta's Product Growth, Pragmatic Engineer, Sherif Mansour's Medium feed), the Aced (formerly Exponent) interview guides, the EU AI Act tracker run by the Future of Life Institute (FLI), and Epoch AI.
- **Lenny's Newsletter:** I could read only titles, dates, public podcast show notes from the RSS feed, and post metadata. Paid post bodies were not read. Figures from Lenny's late-2026 job market report come from a **secondary summary** (CellCog). That summary says it checked quotes against the free part of the report. Treat those numbers as reliable in outline but secondary.
- **Not reached:** Reddit, TrueUp and Medium article pages were blocked (Cloudflare, or fetches were refused). I did not consult Reforge or Shreyas Doshi directly; the one Doshi quote below comes through Cagan.
- **Thin or uncertain items are marked [THIN] or [UNCERTAIN].**

---

## (a) Key findings

### Q1. How the PM role changed in 2025-2026

1. **Delivery is no longer the bottleneck; discovery is.** Cagan says the cost of building "has dropped so dramatically" that "the real bottleneck is in discovering a solution that's worth building". He calls the project model "a turbo-charged feature factory". (SVPG, "Build to Learn vs Build to Earn", 16 Apr 2026, https://www.svpg.com/build-to-learn-vs-build-to-earn/)
2. **Cagan's three PM roles, and AI's effect on each** (SVPG, "AI and the Future of the Product Role", 6 Nov 2026, https://www.svpg.com/ai-and-the-future-of-the-product-role/):
   - **Product owner (Scrum or SAFe backlog role):** "already being phased out".
   - **Feature-team PM (project coordination):** "less need", as companies use agents to automate the "software factory".
   - **Empowered-team PM (discovery, value and viability):** "in especially high demand". This PM sits "at the center of the eval process" for probabilistic (AI) products.
   - The same article quotes Shreyas Doshi: PMs who see their main job as "execute" are finding it "way harder to get hired at top companies" than PMs who see it as "make the product successful".
3. **"Builder PM" is real, but it means building to learn.** Cagan (16 Apr 2026, link above):
   - Teams make "10-20 prototypes (or prototype iterations) per week", and PMs can now make them without a designer or engineer.
   - PMs with a technical foundation may also take on engineering with Claude Code or Cursor. Cagan says that is fine, but the PM's building has a different purpose: build to learn, not build to earn.
   - He warns that non-engineers confuse high-fidelity prototypes with products and have "embarrass[ed] themselves in front of their engineers". (SVPG, "Prototypes vs Products", 7 Nov 2025, https://www.svpg.com/prototypes-vs-products/)
4. **Roles are expanding, not merging into one "AI builder".** Sherif Mansour (Atlassian, about 450 PMs), "Direct the ship, don't row it", 1 Jun 2026 (Medium feed: https://medium.com/feed/@sherifmansour; article: https://sherifmansour.medium.com/direct-the-ship-dont-row-it-28785929626f):
   - The AI builder role is real and growing, especially in startups, but it is "not going to be for the vast majority of product folks".
   - PM-to-engineer ratios at Atlassian are "approach[ing] 1:15 in most product teams and 1:20 in most platform teams". With AI, PMs say these feel like 1:30 or 1:40.
   - His conclusion: a PM writing code "isn't addressing the right problem". The job is to direct and to build a "shared brain" with the team. [Single company; directional.]
5. **Flatter teams and fewer specialists.** Lenny's late-2026 job market report, 10 Nov 2026 (https://www.lennysnewsletter.com/p/state-of-the-tech-job-market-late), via the CellCog summary (https://cellcog.ai/blog/tech-job-market-late-2026/, read Dec 2026) [secondary]:
   - Product design openings are at a record low (about 1,924). There are 3.8 open PM roles for every design role, up from 1.9 in early 2023.
   - US user research hires fell 66% since 2022.
   - Lenny reads this as "the collapse of specialized/siloed engineering disciplines" and a faster pace of product development.
   - Implication: PMs increasingly do their own research and design-adjacent work.
6. **Some AI-native companies run without PMs.** Serval (valued at over $3B) "has never hired a product manager". It uses forward deployed engineers (FDEs) instead. FDE postings are up about 400% in a year. (Lenny's Podcast, Jack Gaul, 6 Dec 2026, https://www.lennysnewsletter.com/p/inside-techs-fastest-growing-role)
7. **A counter-signal on growth.** Sherif Mansour argues "PM roles are growing fastest in the AI era" and says Atlassian is "hiring more juniors than ever" (Lenny's Podcast, 22 Nov 2026, https://www.lennysnewsletter.com/p/first-principles-what-it-takes-to). Atlassian "flipped the pyramid": it now hires more juniors and more seniors, and fewer mid-level people. Its internal research found juniors are 19-30% more likely to use AI, and seniors are better at spotting "slop". (Mansour, "On hiring 'juniors' in the world of AI", 3 Aug 2026, Medium feed above)
8. **AI in daily PM work is mainstream.** At Atlassian:
   - Over 90% of PMs use AI tools weekly and save about 40 minutes a day. They use agents for decision-doc review (based on the DACI decision framework), PRD drafting and review, and discovery workflows. (Mansour, "Four agents Atlassian's PMs use…", 3 Jul 2025, Medium feed above)
   - A late-2026 example: an Atlassian principal AI PM automated the customer feedback loop, turning every piece of feedback into a call, a recap and a weekly theme report. (Product Growth, 7 Dec 2026, https://www.news.aakashg.com/p/automate-customer-feedback-loop)
9. **The counterweight: AI exposes old problems more than it creates new ones.** (Product Talk podcast "What AI Changes", 3 Nov 2026, https://www.producttalk.org/what-ai-changes-all-things-product-podcast-with-teresa-torres-petra-wille/)
   - Teresa Torres: "'Delivery is free, so skip discovery'" leaves you unable to learn why something failed.
   - Story-based customer interviewing is unchanged.
   - Scrum may fade, but planning, aligning, reviewing and measuring do not.
10. **Outcomes vs predictability.** In 2026 "we have never had the problem of abundant output yet scarce outcomes more than we do today". Cagan now frames the real trade-off as outcomes vs predictability. (SVPG, 12 Oct 2026, https://www.svpg.com/predictability-vs-outcomes/)

### Q2. AI product management today

1. **Evals are now a core PM skill, and practice has converged.** (Hamel Husain and Shreya Shankar, "AI Evals: Everything You Need to Know", 18 Sep 2026, https://hamel.dev/blog/posts/evals-faq/; they have taught more than 5,000 engineers and PMs.) The standard practice:
   - **Error analysis on real traces** comes first.
   - **Binary pass/fail** judgments are preferred over 1-5 (Likert) scales.
   - **LLM judges are validated against human labels.**
   - Evals are kept separate from guardrails.
   - Evals run differently in CI (before release) and in production monitoring.
   - "Product evals" (your system) are distinct from "model benchmarks".
2. **The same practice from industry PMs.** (Product Growth, "A FAANG PM's Guide to Practical AI Evals", 24 Nov 2026, https://www.news.aakashg.com/p/practical-ai-evals)
   - "You can't be a PM on AI products without building evals."
   - Four steps: define good (helpful, honest, harmless, as yes/no tests); set the bar between a competitor floor and a best-model ceiling; scale with LLM judges after human experts label; then iterate.
   - Aakash's caveat: "People are saying evals are the new PRD. I don't think so."
3. **Fix categories of errors, not single bugs.** Patching the prompt for every complaint overfits and makes the agent "brittle". With AI, "good enough is the hardest" bar, and sales and support must share that definition. (Product Talk "Bugs", 24 Nov 2026, https://www.producttalk.org/bugs-all-things-product-podcast-with-teresa-torres-petra-wille/)
4. **Agents are standard, and they change the lifecycle.**
   - Salesforce's head of AI engineering proposes an "ADLC" (agent development lifecycle): observe, build, test, evaluate, deploy, in a continuous loop. Teams rework agents with each new model and watch for context drift. "Budget for evals and observability before you budget for the build." (Product Growth, 3 Nov 2026, https://www.news.aakashg.com/p/salesforce-ai-native-product-team)
   - A case study: Your360's voice agent replaced a single prompt with **state machines**, built evals from **personas based on failed calls**, and used automated flags instead of reviewing every transcript. (Product Talk, 15 Oct 2026, https://www.producttalk.org/building-an-ai-voice-agent-for-360-degree-feedback-how-your360-ai-uses-state-machines-evals-and-layered-synthesis/)
5. **The PM is accountable for evals and viability.** Cagan: for probabilistic products, viability risks (unit economics, legal liability, safety, privacy, compliance, ethics) "can be considerable", so the empowered PM is "at the center of the eval process" (6 Nov 2026, link in Q1).
6. **Cost economics.**
   - The price of a fixed capability falls very fast: 9x to 900x per year depending on the task. For example, reaching GPT-4-level performance on PhD-level science questions got 40x cheaper per year. (Epoch AI, "LLM inference prices have fallen rapidly but unequally across tasks", https://epoch.ai/data-insights/llm-inference-price-trends; no date shown on the page, published 2025 [UNCERTAIN date])
   - Agentic use drives up token volume, so "2027 is about agent cost optimization" (Metaview CTO, How I AI, 9 Dec 2026, https://www.lennysnewsletter.com/p/how-metaview-hit-90-ai-adoption-company).
   - incident.io cut its AI spend from $4,500 to $1,600 per developer per month (Pragmatic Engineer, 30 Oct 2026, https://newsletter.pragmaticengineer.com/p/the-pulse-anthropic-kills-the-coding; teaser only [THIN]).
7. **Interviews test AI technical fluency.** Meta's AI round asks about latency, token usage, retrieval and inference compute (Aced Meta guide, below). So "standard" AI PM literacy now includes RAG (retrieval-augmented generation), tokens, latency, and model choice.
8. **EU AI Act: dates as amended**, per the FLI tracker last updated 31 Aug 2026 (https://artificialintelligenceact.eu/implementation-timeline/):
   - **2 Feb 2025:** prohibitions and the **AI literacy** duty apply.
   - **2 Aug 2025:** obligations for general-purpose AI (GPAI) models apply.
   - **2 Aug 2026:** "the remainder of the AI Act starts to apply", including the **Article 50 transparency** duties. One example: people must be told they are interacting with an AI system (https://artificialintelligenceact.eu/article/50/). Generative systems already on the market before that date must comply with the content-marking duty (Art. 50(2)) by **2 Dec 2026**.
   - **2 Dec 2027:** high-risk obligations for **Annex III** systems apply. **2 Aug 2028:** high-risk obligations for **Annex I** (product-safety) systems apply. These are later than the original Aug 2026 and Aug 2027 dates, which reflects the EU's "digital omnibus" delay. [The amendment is inferred from the tracker; I did not read the omnibus text itself.]
   - **Relevant to the course:** Annex III point 4(b) lists as high-risk AI used "to allocate tasks based on individual behaviour or personal traits or characteristics or to monitor and evaluate the performance and behaviour" of workers (https://artificialintelligenceact.eu/annex/3/). Shiftly's AI rota allocates shifts to staff, so this is a live question for the course's own example. Whether it applies depends on what inputs the rota uses [needs legal judgment; present it as "check", not "is high-risk"].

### Q3. PM hiring and interviews in 2025-2026

1. **Openings are up; outside hires are flat or down.**
   - **Openings:** Lenny said in March 2026 that "PM openings are at the highest levels we've seen in over three years" (post: "State of the product job market in early 2026", 24 Mar 2026, https://www.lennysnewsletter.com/p/state-of-the-product-job-market-in-ee9; quote from his X post as shown in a search snippet [THIN]).
   - **Lenny, November 2026** (late-2026 report, via the CellCog summary [secondary]): 7,303 open PM roles at tech companies, a near four-year high and 75% above the March 2023 low. But US PM hires over the past 12 months were about 32,600, 4% below January 2024. PMs rose from 16% to 21% of hires across the five core tech roles. PM job descriptions name "LLM" in 11%, SQL 9%, Claude 5% and Cursor 3%. Remote options are at a record low (14.4%), and the Bay Area share is at a record high.
   - **Aakash Gupta with Live Data Technologies (job changes) and Levels.fyi (pay)** ("The Definitive Report on PM Compensation and Hiring in 2026", 22 Oct 2026, https://www.news.aakashg.com/p/product-manager-salary-hiring-report-2026):
     - Outside PM hires are down 45% since 2022 and flat for 2023-2025. The early read for 2026 is down about 19% [partial-year data].
     - AI PM hires are up 2.5x since 2022, but are still only about 7 of every 100 PM hires. Meanwhile 46% of open PM postings are AI PM roles.
     - Median PM pay is $250K in 2026, up 14% from 2022, mostly because of a mix shift toward senior levels.
     - The most junior level (L1) fell from 17% to 11% of pay reports. **Entry is narrower.**
     - Banks and payment networks (Capital One, JPMorgan Chase, Mastercard, Visa) are among the top PM hirers. Meta hires fell 30% and Microsoft 31%. The top 10 employers make under 5% of all PM hires.
2. **Referrals beat applications.** Of 100 recent hires Aakash surveyed, 49 got the job through a referral and 11 through a cold application. (Product Growth, 5 Dec 2026, https://www.news.aakashg.com/p/pm-job-book-2026-edition) [Coaching-audience sample; directional.]
3. **New interview formats.**
   - **Meta "Product Sense with AI"** (Aced guide, updated about Nov 2026, https://www.aced.io/guides/meta-product-manager-interview):
     - About 30 minutes of product sense, then about 30 minutes of live prototyping in Meta's internal tool, built on its Llama model.
     - It is graded on how you direct and critique the AI and explain your prompting choices.
     - Follow-ups cover latency, retrieval, tokens and compute.
     - It is used in some loops (Central Products, AI roles). It can replace the standard product sense round and may come with a "product architecture" interview.
   - **Google** (Aced guide, about Nov 2026, https://www.aced.io/guides/google-product-manager-interview): there is a new competency, "Problem Space Understanding". AI orgs (Gemini, DeepMind) "add prototyping and AI system design rounds". One candidate report describes live prototyping during the product design round.
   - **Anthropic** (Aced guide, about Nov 2026, https://www.aced.io/guides/anthropic-product-manager-interview): a written take-home capped at 3 pages, which must say how the feature improves when the next model ships. There are values or safety questions in every round, plus a separate culture round.
   - **Take-homes are common.** About 40-45% of PM job seekers face at least one, and 16-31% of processes ask for one. There are five types: PRD, strategy or roadmap, case study, past project, and **AI prototype**. Anthropic forbids using Claude unless told otherwise, and some graders run answers through AI-text detectors such as Pangram. What is graded is "whether your judgment adds something that AI can't produce for anyone else with the same prompt". (Product Growth, 30 Oct 2026, https://www.news.aakashg.com/p/pm-take-home-assignment-playbook) [Coaching data; small samples.]
   - **The interview-prep market has caught up.** Interview guides now cover "live vibe coding interviews", "Vibe Coding Interviews for PMs" (29 Jul 2026), "AI PM Technical Interviews" (22 Jul 2026), "The AI Product Sense Interview Guide" (29 Apr 2026) and "How to Crack the NEW Google PM Interview" (16 Jul 2026). Titles and dates come from the Product Growth archive at https://www.news.aakashg.com/archive [content paywalled; I read titles and descriptions only].
4. **What hiring managers look for.**
   - Outcome ownership over execution (the Doshi quote via Cagan, 6 Nov 2026).
   - Judgment that AI can't reproduce (take-home playbook above).
   - Directing and critiquing AI tools (Meta guide).
   - Mission and values fit at AI labs (Anthropic guide).
   - For engineers switching in, these together mean technical depth is now an asset in AI rounds, but **only** alongside product judgment. [Synthesis.]
5. **Engineering interviews are changing too.** One Anthropic team dropped its coding (data structures and algorithms) interview. Amazon formally added AI usage and being close to customers to its engineer and engineering-manager expectations. (Pragmatic Engineer, 30 Oct 2026, link in Q2 [teaser only])

### Q4. Engineer → PM: current practitioner advice

1. **Aim for the empowered PM role, and build to learn.** Engineers already understand why prototypes and products differ, which Cagan names as an advantage (SVPG, 7 Nov 2025, link in Q1). The risk is drifting into "taking on more of the engineering personally" instead of discovery (SVPG, 16 Apr 2026, link in Q1).
2. **Direct, don't row.** In orgs with high engineering throughput, "the best use of a PM's time is not building. It's directing." Mansour quotes Amol Avasare, Anthropic's head of growth (Mansour, 1 Jun 2026, link in Q1). Coding is still valuable for empathy and quick fixes.
3. **Accept a given solution and still do discovery.** For new PMs who are handed solutions (common after an internal move):
   - "Even a narrow, fully-specced solution (or an AI-written PRD) is a fine starting point". Surface its assumptions and test them.
   - Use "levels of empowerment": start with "build this, own the how" and earn broader scope as you build trust.
   - (Product Talk "Solution-First Discovery", 8 Dec 2026, https://www.producttalk.org/solution-first-discovery-all-things-product-podcast-with-teresa-torres-petra-wille/)
4. **Pick the door with the most demand.**
   - The AI PM door is widest: AI PM outside hires ran 47-89% above exits each year from 2022 to 2025 (Aakash, 22 Oct 2026). Titles to search for include "agent PM" and "forward deployed PM" (same report, paywalled section listing).
   - Deployment roles (FDE) are presented as a strong current move for PMs (Lenny's Podcast, 6 Dec 2026).
   - Junior intake is narrower overall (L1 share down). So an **internal transfer**, which skips the outside-hire funnel, is relatively more valuable. [Synthesis from the hiring data; I found no 2026 source on internal transfer rates.]
5. **Evidence to build.** Aakash's 2026 job book stresses positioning, referrals, work products that get replies, and "show AI product experience before [holding] an AI PM title" (5 Dec 2026). Sources converge on:
   - Live prototypes tested with users (Cagan).
   - Eval work on a real AI feature (Cagan, Hamel).
   - Written judgment that is not generic AI output (Aakash).
   - Lenny's community thread "building product sense as an engineer" (28 Nov 2026, https://www.lennysnewsletter.com/p/community-wisdom-getting-hired-for) is relevant, but the body is paywalled and was not read [THIN].
6. **Senior judgment matters more.** Juniors produce volume; seniors catch slop (Mansour, 3 Aug 2026). For a switching engineer, the selling point is "I can judge AI output in my domain". That is stronger than "I can use AI tools".

### Q5. Frameworks in the course: outdated or under pressure?

**None of the course's core frameworks is declared obsolete** in the 2025-2026 sources I read: the Mom Test, JTBD, the opportunity solution tree, assumption mapping, fake doors, RICE/ICE, cost of delay, Kano, now-next-later roadmaps, north star metrics, OKRs, metric trees, Rumelt's strategy kernel and Dunford's positioning. Torres explicitly says story-based interviewing is unchanged (3 Nov 2026). What is under pressure:

| Course element | 2025-2026 signal | Source |
|---|---|---|
| Dedicated **product owner** and Scrum backlog role (execution/04, interviews/06) | "already being phased out" | Cagan, 6 Nov 2026 |
| **Scrum ceremonies** as the default frame (execution/04) | May fade; the underlying work stays | Torres, 3 Nov 2026 |
| **1-3 or 1-5 quality scores** in evals (ai-pm/03) | Binary pass/fail plus error analysis is the current recommendation | Hamel, 18 Sep 2026 |
| **Paper or clickable prototypes** as the main prototype types (discovery/05) | AI-generated, live-data prototypes; "10-20 per week" | Cagan, 16 Apr 2026 |
| **"PM does not write code"** (foundations/01) | PMs build to learn; coding is fine if it doesn't displace directing | Cagan, Apr 2026; Mansour, Jun 2026 |
| **Manual-only synthesis** (discovery/06) | AI agents in feedback loops and synthesis | Mansour, Jul 2025; Product Growth, 7 Dec 2026 |
| **"Empowered teams never take solutions"** dogma | Torres: solution-first discovery is valid | Product Talk, 8 Dec 2026 |
| **Interview loop without AI rounds** (interviews/01) | AI product sense, live prototyping, AI system design | Aced guides, Nov 2026 |

---

## (b) Gap list against the course (prioritized)

### HIGH

1. **Update `discovery/05-prototypes-and-fake-doors`**
   - **Add:** an "AI prototype" rung on the ladder of cheap tests. That is a working, live-data prototype made in hours with tools like Claude Code, Cursor, v0 or Lovable.
   - **Teach:** build to learn vs build to earn; still test with about 5 users; and "a prototype is not a product" (reliability, scale, compliance).
   - **Add a quiz item:** a stakeholder wants to ship the prototype.
   - Sources: Cagan, 16 Apr 2026 and 7 Nov 2025.
2. **New lesson: "Prototyping with AI: build to learn"** (module: discovery, after 05). Outline:
   - (1) Turn one open question into a 2-hour AI prototype; decide what it must prove before you build.
   - (2) Run 5 user sessions, plus show the engineering lead (feasibility) and the business (viability); iterate to many versions per week.
   - (3) The handoff: what engineering must rebuild, and why you never demo it as "nearly done".
   - Merge with item 1 if lesson count is fixed.
3. **Update `ai-pm/03-evals-for-pms`**
   - **Reorder:** error analysis on real traces comes first. Then binary pass/fail checks per failure type. Validate the LLM judge against human labels before trusting it.
   - **Replace** the "quality scores from 1 to 3" with yes/no checks.
   - **Add:**
     - Set the bar between a competitor floor and a best-model ceiling.
     - Evals run in CI and in production monitoring.
     - "Fix categories, not single bugs" (overfitting the prompt).
     - Evals vs guardrails.
   - Sources: Hamel, 18 Sep 2026; Product Growth, 24 Nov 2026; Product Talk, 24 Nov 2026.
4. **Update `interviews/01-the-pm-interview-loop`**
   - **Add the AI-era rounds:**
     - Meta "Product Sense with AI": 30 minutes of case plus 30 minutes of live prototyping, graded on directing and critiquing the AI.
     - AI system design and prototyping rounds in AI orgs (Google Gemini, DeepMind).
     - Product architecture rounds.
     - Take-homes, including AI prototype take-homes, with AI-use rules (some forbid AI; some detect it).
   - **Update** the "sometimes a take-home" line: it applies to 16-31% of processes, more at Series A-D and AI-native companies.
   - Sources: Aced Meta, Google and Anthropic guides (Nov 2026); Product Growth, 30 Oct 2026.
5. **New lesson: "AI rounds: live prototyping and AI product sense"** (module: interviews). Outline:
   - (1) Format and grading: case first, then build. Narrate your prompting choices and critique the output.
   - (2) Technical follow-ups a former engineer should ace: latency, tokens and cost, retrieval (RAG), model choice, evals.
   - (3) Take-home rules: disclose AI use, beat the internal bar, add an insight no prompt would produce; Anthropic-style "how does this improve with the next model?".
6. **Update `interviews/06-making-the-switch`**
   - **Add a 2026 market reality box:**
     - Openings near a 4-year high, but outside hires flat or down.
     - Fewer junior hires (L1 share 17% → 11%).
     - AI PM is about 46% of postings but about 7% of hires.
     - Banks and payment networks are big hirers.
     - 49 of 100 recent hires came through referrals, 11 through cold applications.
   - **Add doors:** AI PM, agent or deployment roles (FDE, forward-deployed PM), and product engineer.
   - **Add portfolio items:** a tested AI prototype and an eval suite with error analysis.
   - **Fix:** the product owner path mention should warn that dedicated PO roles are shrinking.
   - Sources: Aakash, 22 Oct and 5 Dec 2026; Lenny (via CellCog), 10 Nov 2026; Cagan, 6 Nov 2026.
7. **Update `foundations/01-what-a-pm-does`**
   - **Replace** the takeaway "A PM's week goes to … not to writing code" with: "You may build, but you build to learn (prototypes), not to earn (production code); your scarce job is deciding what is worth building".
   - **Add** Cagan's three versions of the role (feature-team PM, product owner, empowered PM) and how AI affects each.
   - **Add** rising PM-to-engineer ratios (Atlassian ~1:15 to 1:20, feeling like 1:30 to 1:40) and "direct the ship, don't row it".
8. **Update `ai-pm/06-ai-risks-and-guardrails`**
   - **Add an EU AI Act step with current dates:**
     - AI literacy: Feb 2025.
     - Art. 50 transparency: Aug 2026, with the Dec 2026 deadline for generative systems already on the market.
     - Annex III high-risk obligations: 2 Dec 2027.
   - **Add a Shiftly-specific prompt:** "Does our AI rota allocate tasks to workers based on behaviour or traits? If so, Annex III 4(b) may make it high-risk; bring in legal early".
   - **Keep it framed as "check with legal"**, not legal advice.
   - Sources: FLI tracker (updated 31 Aug 2026), Annex III, Art. 50.
9. **New lesson: "Agents: when the AI acts, not just drafts"** (module: ai-pm, after 04). Outline:
   - (1) From draft to action: autonomy levels, approvals and undo, permissions, and audit trails.
   - (2) Structure beats one big prompt: state machines and tools. Evaluate multi-step traces and test with personas built from failed sessions.
   - (3) The agent lifecycle (ADLC): expect to rework the agent with each new model, watch for context drift, and budget for observability. Sources: Product Growth, 3 Nov 2026; Product Talk, 15 Oct 2026; Hamel FAQ.

### MEDIUM

10. **Update `discovery/06-synthesizing-research`**
    - **Add** AI-assisted synthesis: auto-recaps, theme reports, agent-run feedback loops.
    - **Add** the rules that keep it honest: trace every theme back to verbatim quotes, count before you claim, read a sample raw, and watch for themes that sound plausible but have no evidence behind them.
    - **Note** that user research headcount is shrinking (US hires down 66% since 2022), so PMs do more of this themselves.
    - Sources: Product Growth, 7 Dec 2026; Mansour, Jul 2025; CellCog/Lenny, Nov 2026.
11. **Update `execution/01-writing-a-prd`**
    - **Add:** AI drafts the PRD, and the PM owns the problem, the non-goals and the evidence.
    - **Add:** the spec for AI features is PRD + prototype + eval.
    - **Add:** reviewers can spot generic AI text, so put your own insight in.
    - Sources: Mansour, Jul 2025 (PRD agent); Torres, 8 Dec 2026 ("AI-written PRD" as a starting point); Aakash, 24 Nov 2026 (evals are not the PRD).
12. **Update `ai-pm/05-cost-latency-quality`**
    - **Add:** price per fixed capability drops 9-900x per year, so re-run unit economics at every model change.
    - **Add:** agents multiply tokens per task, so cost is about the distribution of tasks, not the average.
    - **Add:** "agent cost optimization" is the 2027 theme.
    - Sources: Epoch AI; Metaview, 9 Dec 2026.
13. **Update `execution/04-pm-in-the-sprint`**
    - **Add a sidebar:** with AI-accelerated delivery, the PM must not become the bottleneck. Keep a ready supply of validated problems, answer within hours, and stay in touch with discovery.
    - **Add:** the dedicated product owner role is fading (Cagan); rituals persist under new names (Torres).
14. **Update `foundations/04-the-product-trio`**
    - **Add:** roles are "expanding, not merging" (Mansour). Many teams have no dedicated designer or researcher (3.8 PM openings per design opening).
    - **Teach** what the PM picks up and what still needs a specialist.
15. **Update `discovery/03-opportunity-solution-tree` or `discovery/04-assumption-testing`**
    - **Add** "solution-first discovery": when a leader hands you a feature, map its assumptions onto the tree and test them, and use levels of empowerment.
    - Source: Product Talk, 8 Dec 2026.
16. **Update `interviews/02-product-sense`**
    - **Add** what interviewers expect now: an end-to-end MVP, named competitors, and why this company should build it (Meta).
    - **Add** the newer framing competency, problem space understanding (Google).
    - **Add** AI-flavoured prompts ("design an agent for…", "Gemini usage is down") with an eval-based success metric.

### LOW

17. **Update `prioritization/04-roadmaps`**: add Cagan's "outcomes vs predictability" framing. Many orgs value predictability first; show when a date-driven roadmap is legitimate (SVPG, 12 Oct 2026).
18. **Update `interviews/05-your-engineer-story`**: add STAR stories about judging AI output (catching slop, setting a quality bar) and AI-era behavioral questions. Prepare a values or "why this company" story for mission-led labs (Aced Anthropic guide).
19. **Update `stakeholders/03-written-updates`**: add a short note that readers now skim AI-generated text, so brevity and a human voice matter more. [THIN: Pragmatic Engineer, "Is Amazon's writing culture collapsing because of AI?", 19 Nov 2026, title only.]
20. **Update `metrics/04-ab-testing`**: add one line that experimentation now covers qualitative and prototype tests, not only A/B optimization (SVPG, "Experimentation, AI and the Product Model", 21 Oct 2026, https://www.svpg.com/experimentation-ai-and-the-product-model/).
21. **Update `ai-pm/01-what-ai-changes`**: add that new models arrive every few months, so plan to simplify and rework AI features, not only pin versions (Salesforce ADLC, 3 Nov 2026).

---

## (c) Practical switch checklist: engineer to PM, as of December 2026

**Positioning (week 1-2)**
- [ ] Decide which PM role you want: an empowered PM who owns an outcome, not a backlog-only product owner (Cagan says that role is fading).
- [ ] Check the market where you are. Openings are high but outside hiring is tight and junior intake narrow, so an **internal transfer** is your best odds. Banks and payment companies hire many PMs.
- [ ] Tell your manager and the head of product that you want to move. Ask what evidence would make it an easy yes, and agree a 90-day plan.

**Evidence (months 1-3, while still an engineer)**
- [ ] Join customer calls weekly. Run 5+ story-based interviews yourself and write up the synthesis (themes traced back to quotes).
- [ ] Take one feature you were *handed* and do "solution-first discovery": list its assumptions, test the riskiest one, and report back.
- [ ] Build **one AI prototype** for a real open question, test it with 5 users, and write down what you learned. Do not let it ship as production code.
- [ ] If your product has an AI feature, run **error analysis on 50-100 real traces**. Write binary checks for the top failure types and propose a quality bar.
- [ ] Write a one-page PRD for one bet: problem, non-goals, success metric and guardrail metric.
- [ ] Keep your engineering work strong; an internal move runs on reputation.

**Skills to be fluent in**
- [ ] Discovery: interviews, opportunity solution tree, assumption tests.
- [ ] Metrics: funnels, cohorts, A/B pitfalls, SQL basics.
- [ ] AI PM literacy: evals, cost per task, latency vs quality, RAG and agents, prompt injection. Also EU AI Act basics if you have EU users (transparency since Aug 2026; high-risk duties from Dec 2027).
- [ ] Clear, short writing in your own voice.

**Interview prep (if you go external, or the internal loop is formal)**
- [ ] Standard rounds: product sense, analytics and metrics, strategy and estimation, behavioral (STAR).
- [ ] Practise **live AI prototyping**: about 30 minutes, narrating your prompting choices and critiquing the output.
- [ ] Prepare for AI technical follow-ups: latency, tokens and cost, retrieval, evals.
- [ ] Practise a 3-page take-home under a time limit. Follow each company's AI-use rule and add an insight a prompt wouldn't produce.
- [ ] Build a referral path for every target company (49/100 recent hires came through referrals).

**Doors to consider**
- [ ] Internal PM transfer (best).
- [ ] AI PM, or agent PM, on a team you already know technically.
- [ ] Forward deployed or deployment roles as a bridge to customer-facing product work.
- [ ] Technical PM (TPM) or platform PM.
- [ ] Startup or product-engineer roles at companies that hire few PMs.

**First 90 days as a PM**
- [ ] Direct, don't row: put your time into the team's shared context and into choosing what to build, not into writing production code.
- [ ] Prototype freely to learn; never present a prototype as "almost done".
- [ ] Set up a quality bar (evals) and stop rules before any AI launch.
- [ ] Be fast to answer so you never become the team's bottleneck.

---

## Source list (all read 9 Dec 2026 unless noted)

**SVPG (Marty Cagan)**
- "AI and the Future of the Product Role", 6 Nov 2026: https://www.svpg.com/ai-and-the-future-of-the-product-role/
- "Experimentation, AI and the Product Model", 21 Oct 2026: https://www.svpg.com/experimentation-ai-and-the-product-model/
- "Predictability vs Outcomes", 12 Oct 2026: https://www.svpg.com/predictability-vs-outcomes/
- "A Fresh Definition of The Product Role", 10 Aug 2026: https://www.svpg.com/a-fresh-definition-of-the-product-role/
- "Build to Learn vs Build to Earn", 16 Apr 2026: https://www.svpg.com/build-to-learn-vs-build-to-earn/
- "Prototypes vs Products", 7 Nov 2025: https://www.svpg.com/prototypes-vs-products/

**Product Talk (Teresa Torres)**
- "Solution-First Discovery", 8 Dec 2026: https://www.producttalk.org/solution-first-discovery-all-things-product-podcast-with-teresa-torres-petra-wille/
- "Bugs", 24 Nov 2026: https://www.producttalk.org/bugs-all-things-product-podcast-with-teresa-torres-petra-wille/
- "What AI Changes", 3 Nov 2026: https://www.producttalk.org/what-ai-changes-all-things-product-podcast-with-teresa-torres-petra-wille/
- Your360 AI voice agent case study, 15 Oct 2026: https://www.producttalk.org/building-an-ai-voice-agent-for-360-degree-feedback-how-your360-ai-uses-state-machines-evals-and-layered-synthesis/

**Hamel Husain and Shreya Shankar**
- "AI Evals: Everything You Need to Know", 18 Sep 2026: https://hamel.dev/blog/posts/evals-faq/

**Product Growth (Aakash Gupta)**
- "The Definitive Report on PM Compensation and Hiring in 2026", 22 Oct 2026: https://www.news.aakashg.com/p/product-manager-salary-hiring-report-2026
- "How to Ace PM Interview Presentations and Homework in the AI Era", 30 Oct 2026: https://www.news.aakashg.com/p/pm-take-home-assignment-playbook
- Salesforce AI-native team, 3 Nov 2026: https://www.news.aakashg.com/p/salesforce-ai-native-product-team
- "A FAANG PM's Guide to Practical AI Evals", 24 Nov 2026: https://www.news.aakashg.com/p/practical-ai-evals
- PM job book, 2026 edition, 5 Dec 2026: https://www.news.aakashg.com/p/pm-job-book-2026-edition
- Agentified customer feedback loop (Atlassian), 7 Dec 2026: https://www.news.aakashg.com/p/automate-customer-feedback-loop
- Archive titles and descriptions only (vibe coding interviews 29 Jul 2026; AI PM technical interviews 22 Jul 2026; AI product sense guide 29 Apr 2026; new Google PM interview 16 Jul 2026): https://www.news.aakashg.com/archive

**Sherif Mansour (Atlassian)**, via the Medium feed https://medium.com/feed/@sherifmansour
- "Four agents Atlassian's PMs use…", 3 Jul 2025
- "Direct the ship, don't row it", 1 Jun 2026
- "On hiring 'juniors' in the world of AI", 3 Aug 2026

**Lenny's Newsletter and Podcast** (show notes from RSS, plus post titles and dates)
- Sherif Mansour episode, 22 Nov 2026: https://www.lennysnewsletter.com/p/first-principles-what-it-takes-to
- Forward deployed engineers (Jack Gaul), 6 Dec 2026: https://www.lennysnewsletter.com/p/inside-techs-fastest-growing-role
- Metaview (How I AI), 9 Dec 2026: https://www.lennysnewsletter.com/p/how-metaview-hit-90-ai-adoption-company
- "State of the product job market in early 2026", 24 Mar 2026: https://www.lennysnewsletter.com/p/state-of-the-product-job-market-in-ee9
- "State of the tech job market: late 2026", 10 Nov 2026: https://www.lennysnewsletter.com/p/state-of-the-tech-job-market-late
- Secondary summary of the late-2026 report: CellCog, https://cellcog.ai/blog/tech-job-market-late-2026/

**Aced (formerly Exponent) interview guides**, updated about Nov 2026
- https://www.aced.io/guides/meta-product-manager-interview
- https://www.aced.io/guides/google-product-manager-interview
- https://www.aced.io/guides/anthropic-product-manager-interview

**Pragmatic Engineer**
- "The Pulse: Anthropic kills the coding interview", 30 Oct 2026, teaser only: https://newsletter.pragmaticengineer.com/p/the-pulse-anthropic-kills-the-coding
- "Is Amazon's writing culture collapsing because of AI?", 19 Nov 2026, title only: https://newsletter.pragmaticengineer.com/p/the-pulse-is-amazons-writing-culture

**EU AI Act** (FLI tracker)
- Implementation timeline, updated 31 Aug 2026: https://artificialintelligenceact.eu/implementation-timeline/
- Annex III: https://artificialintelligenceact.eu/annex/3/
- Article 50: https://artificialintelligenceact.eu/article/50/

**Epoch AI**
- LLM inference price trends (2025, exact date not shown): https://epoch.ai/data-insights/llm-inference-price-trends
