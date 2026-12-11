# Course library

Lumina ships with thirty-five courses. Eight were built from the outlines in `Lumina_Courses.zip`, Astronomy 101 was written without a source outline, eleven AP-style courses (AP Calculus, AP Economics, AP Statistics, AP Physics, AP Chemistry, AP Biology, AP Computer Science, AP World History, AP English Literature, AP Geography, AP Astronomy) four TOEFL iBT preparation courses (TOEFL Reading, Listening, Writing and Speaking) four IELTS Academic preparation courses (IELTS Reading, Listening, Writing and Speaking) four software and data courses (API Design, LangChain in Use, Data Engineering, Analyst Programming) AI Policies in Asia-Pacific and Agentic Engineering and AI Agents were authored without an outline, and English was built earlier.

## Read this first

- **All lesson text, quiz questions and written tasks are authored drafts.** They follow the outline's architecture and learning objectives but must be reviewed by a subject expert before real learners use them.
- **No video files are included.** Video items are transcripts or links only.
- Calculation answers were checked by running the numbers (Python, NumPy, SciPy, `ipaddress`), but this does not replace expert review.
- "OLI" wording and the CMU logo need approval from CMU brand owners before public use.

## How the content is organised

`Course → Unit → Lesson (module/chapter) → Session → Item (reading, video, quiz)`. Each unit has an overview item and a graded assessment (A+ / A / B+ / B / C, pass at B+).

Source files:

| File | Purpose |
| --- | --- |
| `server/content/data/<course>.js` | Learning objectives per module, with an `added` list for objectives that were not in the outline |
| `server/content/<course>/` | Unit files with lesson text, quiz questions, tasks |
| `server/content/builder.js`, `helpers.js` | Turn the files into a course |
| `server/content/index.js` | The library; `npm run seed` loads any course not yet in the database |

Validate everything with `npm run check:content`.

## Courses

Python (2 units) and Java (1 unit) cover only the units present in their outlines; add further units as new files in the same folder and register them in the course's `index.js`.

| Course | Category |
| --- | --- |
| Python Programming | Computer Science & Programming |
| Java Programming | Computer Science & Programming |
| Evidence-Based Management | Business |
| Probability and Statistics | Data Science and Causal Reasoning |
| Modern Biology | Life Sciences |
| Cyber Technology: STEM Pathways | Computer Science & Programming |
| Engineering Statics | Engineering and Technology |
| Introduction to Psychology | Social Sciences |
| AP Calculus | Mathematics and Logic |
| AP Economics | Social Sciences |
| AP Statistics | Data Science and Causal Reasoning |
| AP Physics | Physical Sciences |
| AP Chemistry | Physical Sciences |
| AP Biology | Life Sciences |
| AP Computer Science | Computer Science & Programming |

## Reconstructed (added) objectives

Where an outline listed a module without objectives, or the objectives were incomplete, objectives were added from the module title and neighbouring modules. They are listed here so the course team can confirm or replace them.

### Python Programming

36 objectives from the outline; 0 module(s) had objectives added.

_None added._

### Java Programming

19 objectives from the outline; 0 module(s) had objectives added.

_None added._

### Evidence-Based Management

118 objectives from the outline; 0 module(s) had objectives added.

_None added._

### Probability and Statistics

57 objectives from the outline; 4 module(s) had objectives added.

- Unit 1, Module 1 *The Big Picture*: Describe the four parts of the big picture of statistics: producing data, exploratory data analysis, probability and inference. · Distinguish between a population and a sample, and between a parameter and a statistic. · Explain why variability makes statistical reasoning necessary.
- Unit 1, Module 2 *Types of Data*: Classify a variable as categorical or quantitative. · Identify the explanatory and response variables in a study (the role-type classification). · Read a data table and identify its cases, variables and values.
- Unit 2, Module 3 *Examining Categorical Data*: Summarize a categorical variable with counts and percentages. · Display a categorical variable with a bar chart or a pie chart and interpret the display. · Recognize misleading displays of categorical data.
- Unit 5, Module 13 *Introduction to Inference*: Explain how the sampling distribution connects a sample statistic to a population parameter. · Distinguish between estimation (confidence intervals) and hypothesis testing as the two forms of inference. · State the conditions under which the inference methods in this unit can be used.

### Modern Biology

183 objectives from the outline; 1 module(s) had objectives added.

- Unit 1, Module 1 *The Cell and the Chemistry of Life*: Describe the central ideas of modern biology: the cell as the unit of life, the flow of information from DNA to RNA to protein, and the role of energy and metabolism. · Distinguish prokaryotic cells from eukaryotic cells and name the main organelles and their functions. · Explain how scientists use experiments and models to study molecules, cells and genes.

### Cyber Technology: STEM Pathways

26 objectives from the outline; 5 module(s) had objectives added.

- Unit 1, Module 1 *PC Hardware*: Identify the main internal components of a PC and describe what each does. · Describe how storage devices connect to the motherboard.
- Unit 1, Module 2 *PC Software*: Distinguish operating systems, applications and utilities. · Explain the role of drivers and updates.
- Unit 2, Module 3 *Network Essentials*: Describe the purpose of IP addresses and common network devices.
- Unit 2, Module 4 *Security Fundamentals*: Describe common threats and basic defenses such as authentication, encryption and firewalls.
- Unit 4, Module 10 *Capstone*: Apply the skills from the pathway to plan the connection of a small network.

### Engineering Statics

79 objectives from the outline; 0 module(s) had objectives added.

_None added._

### Introduction to Psychology

239 objectives from the outline; 0 module(s) had objectives added.

_None added._

### AP Calculus, AP Economics, AP Statistics, AP Physics, AP Chemistry, AP Biology, AP Computer Science

No outline was supplied, so every module objective was authored from the standard first-year topic sequence for each subject and is stored in the `added` list. These courses follow the content framework of the corresponding AP courses but are original text, not College Board material; AP is a registered trademark of the College Board, so check naming before public launch. AP Economics combines microeconomics and macroeconomics in one course. AP Physics follows the algebra-based AP Physics 1 sequence (mechanics, waves, simple circuits) and rounds g to 10 m/s² so calculations can be done by hand. AP Chemistry follows the nine-unit AP Chemistry sequence. AP Biology follows the eight AP Biology units and includes the quantitative skills (water potential, rates, chi-square, Hardy–Weinberg, population growth). AP Computer Science follows AP Computer Science A and is taught in Java; the Java in every traced question was compiled and run to confirm the answers. It overlaps with the separate Introduction to Programming in Java course, and AP Biology overlaps with Modern Biology; the AP courses start from the beginning and cover the AP topic sequence. AP World History follows the nine units of AP World History: Modern (c. 1200 to the present) and teaches the historical thinking skills of comparison, causation and continuity and change. AP English Literature is organized by skill (fiction, poetry, drama, theme and irony, style, literary argument); its example passages are short original texts or brief public-domain quotations (Shakespeare, Wordsworth, Dickinson, Austen, Dickens), and its last unit includes two written tasks scored by a keyword rubric, not by an AI. AP Geography follows the seven units of AP Human Geography and includes the quantitative skills (map scale, density, natural increase, rule of 70, dependency ratio, gravity model, rank-size rule). AP Astronomy has no College Board counterpart: it is an AP-style, quantitative first-year astronomy course (Kepler’s period law, parallax, Wien’s and Stefan–Boltzmann laws, inverse-square law, Doppler shift, Hubble’s law); all of its numbers were checked by calculation. It overlaps with the separate Astronomy 101 course; Daniel decided (2026-12-08) to keep both, so each stays in the library. Each module has one session, so these are shorter than the Psychology course; add sessions per module as needed. All calculations in the quizzes were checked numerically.

## Cover illustrations

Course covers are drawn from a small set of subject illustrations in `web/src/components/ui.jsx` (`MOTIFS`). `motifFor(course)` picks one from the course slug and falls back to its category. To give a new course its own picture, add a slug pattern to `SLUG_MOTIF` and, if needed, a new entry in `MOTIFS`.

## TOEFL iBT courses (2026 format)

TOEFL Reading, TOEFL Listening, TOEFL Writing and TOEFL Speaking (prefixes `tfrd`, `tflis`, `tfwr`, `tfsp`) are independent preparation for the TOEFL iBT as redesigned in January 2026. They are **unofficial**: not made by, affiliated with or endorsed by ETS, and TOEFL is a registered trademark of ETS. All practice items, scripts and model answers are original; no ETS sample items were copied. Each course has five units of two modules, one session per module, 20 quiz questions and about 35 assessment tasks, and is labeled as authored draft text that needs expert review.

Format facts come from ETS pages (checked November 2026) and may change; learners are told to check ets.org/toefl. In that format each section is scored as a band from 1 to 6 in half-band steps, and the overall score is the average of the four bands. Reading has Complete the Words, Read in Daily Life and Read an Academic Passage (about 50 items, adaptive). Listening has Listen and Choose a Response, Listen to a Conversation, Listen to an Announcement and Listen to an Academic Talk (about 47 items, adaptive). Writing has Build a Sentence, Write an Email and Write for an Academic Discussion (12 items). Speaking has Listen and Repeat and Take an Interview (11 items). ETS does not publish a full list of question types for the academic passage and academic talk tasks, so those lessons teach commonly tested skills and say so.

Known limits: Lumina has no audio, so Listening scripts are transcripts to be read aloud and Listen and Repeat sentences are text; Lumina cannot record or score speech, and written tasks are scored by a keyword rubric and checklist, not by AI. An audio or read-aloud feature and speech recording would be natural follow-ups.

## IELTS Academic courses

IELTS Reading, IELTS Listening, IELTS Writing and IELTS Speaking (prefixes `ielrd`, `ielli`, `ielwr`, `ielsp`) are independent preparation for the IELTS **Academic** test. They are **unofficial**: not affiliated with or endorsed by IELTS, the British Council, IDP or Cambridge University Press and Assessment, and IELTS is a registered trademark of its owners. All practice texts, scripts, data and model answers are original, and the content is authored draft text that needs expert review. Each course has five units of two modules, one session per module, 20 quiz questions and about 35 assessment tasks.

"2026 version": the official IELTS pages (checked December 2026) still describe the same four-skill format and 1-9 band scale, so the courses follow that published format: Listening (4 parts, 40 questions, about 30 minutes, played once, six question types), Academic Reading (3 sections, 40 questions, 60 minutes, eleven question types), Academic Writing (Task 1 of at least 150 words in about 20 minutes, Task 2 of at least 250 words in about 40 minutes, Task 2 counting twice, four equally weighted criteria) and Speaking (a recorded face-to-face interview of 11-14 minutes in three parts, four equally weighted criteria). The 2026 changes are mostly about delivery (computer-based testing, a Writing on Paper option in selected markets, IELTS Online, video-call Speaking and One Skill Retake). Several third-party sites claim 2026 changes to question types; IELTS pages did not confirm them, so they are not taught as fact. The General Training module has different Reading and Writing tasks and is not covered. The raw-score-to-band figures quoted are IELTS averages that vary slightly between test versions.

Known limits: Lumina has no audio, so Listening scripts are transcripts to be read aloud; it cannot record or score speech; written tasks are scored by a keyword rubric and checklist, not by AI. Part 1 and Part 3 timings and the topic-count detail in Speaking come from common IELTS guidance more than from the single IELTS page checked, so verify them before launch.

## API Design and LangChain in Use

API Design (prefix `apid`) and LangChain in Use (prefix `lcin`) are software courses in the Computer Science & Programming category. Each has five units of two modules, one session per module, 20 quiz questions and 35 assessment tasks (four multiple choice, two true/false and one written task per unit). No outline was supplied, so all objectives are authored and stored in the `added` list. The content is authored draft text that needs expert review, and written tasks are scored by a keyword rubric, not by AI.

**API Design** is language-neutral and uses JSON over HTTP. It follows public standards: HTTP semantics (RFC 9110: methods, safe and idempotent methods, status codes, conditional requests), problem details (RFC 9457, which obsoletes RFC 7807), the Sunset header (RFC 8594), RFC 8288 links, OAuth 2.0 (RFC 6749 and 6750), the OWASP API Security Top 10 and the OpenAPI Specification (3.1 and 3.2 are mentioned; 3.2.0 was published in September 2025). The Idempotency-Key header and rate-limit header names are described as conventions or drafts, and learners are told to check their status.

**LangChain in Use** targets the LangChain 1.x Python line with the OpenAI API (`langchain-openai`, key from the `OPENAI_API_KEY` environment variable, never in code). Topics: `init_chat_model`, messages, `with_structured_output`, `@tool`, `create_agent`, `response_format`, text splitters, `OpenAIEmbeddings`, `InMemoryVectorStore`, `InMemorySaver` with `thread_id`, middleware and LangSmith tracing. The names and signatures were checked against the public LangChain documentation (December 2026), but **the code was not executed**: PyPI was not reachable from the authoring environment, and Lumina does not run code. Model names such as `openai:gpt-5.4` are examples and change quickly, so the lessons tell learners to check the current docs at docs.langchain.com. This is not an official LangChain or OpenAI product; the names are trademarks of their owners. Before launch, install the packages, run the snippets once and update any renamed APIs.

## Data Engineering and Analyst Programming

Data Engineering (prefix `dena`, Computer Science & Programming) and Analyst Programming (prefix `anpr`, Data Science and Causal Reasoning) follow the same shape as the other software courses: five units of two modules, one session per module, 20 quiz questions and 35 assessment tasks each, with authored objectives (no outline was supplied) and keyword-rubric written tasks. The content is authored draft text that needs expert review.

**Analyst Programming** teaches Python basics, SQL (SQLite examples, with notes on dialect differences), pandas 3.0 (dedicated `str` dtype and Copy-on-Write by default, released January 2026), exploratory analysis, charts with matplotlib, reproducibility and responsible communication. **Every Python and SQL code sample, and every output quoted in the lessons, was run** in the authoring environment (Python 3, pandas 3.0.5, matplotlib 3.11, SQLite 3.53).

**Data Engineering** is tool-neutral: the data lifecycle, star schemas and slowly changing dimensions, ingestion patterns (full, incremental, CDC), file formats, lakes/warehouses/lakehouses and table formats, ELT and idempotent SQL, distributed and streaming concepts, orchestration, data quality, security, governance and cost. The SQL and plain-Python samples were run (SQLite and the standard library). **The Apache Airflow DAG example was not run** (Airflow was not installed) and is marked as illustrative in the lesson; Airflow facts (3.0 DAG versioning, backfills and the Task SDK) come from the Apache Airflow project's release material. Tool names (Spark, dbt, Iceberg, Delta Lake, Airflow and others) are trademarks of their owners; the course is not affiliated with them, and learners are told to check current documentation. Cost and privacy-law statements are general: the lessons tell learners to use provider calculators and ask legal or privacy teams.

## AI Policies in Asia-Pacific

AI Policies in Asia-Pacific (prefix `aipa`, Social Sciences, cover theme rose) is organised **by country or region**: 16 units, each with one chapter (one session, two quiz questions) and an assessment of seven tasks (four multiple choice, two true/false, one written). Units 1-15 cover mainland China, Hong Kong SAR, Macao SAR, Taiwan, Japan, South Korea, Singapore, India, Australia, New Zealand, Vietnam, Indonesia, Malaysia, Thailand and the Philippines. Unit 16 compares the approaches. Daniel asked for chapters by countries or regions (such as Hong Kong), so Hong Kong and Macao have their own chapters. Pacific island states, Pakistan, Bangladesh, Sri Lanka and others are not covered.

**Status date and sources.** The content describes the position as of December 2026, from web research done on 2026-12-10: law-firm and tracker summaries plus a few government pages (for example MSIT for Korea and the Legislative Assembly replies for Macao). It is authored draft text for learning, not legal advice, and it needs expert review before launch. Law in this area changes monthly, so re-check every chapter against the official gazette or regulator page. Where sources disagreed, the lesson says so (India takedown deadline, Thailand draft release date, Australia 2026 standards, Philippines NAIS-PH status). Points marked "reported" come from a single analysis.

**Least certain chapters:** Macao (thin published material), Indonesia, Malaysia, Thailand and the Philippines (drafts and bills that may have moved), Australia and Taiwan (2026 follow-up measures). The courses name laws and agencies that belong to their owners and are unofficial. Written tasks use a keyword rubric, not AI.

## Agentic Engineering and AI Agents

Agentic Engineering and AI Agents (prefix `agen`, Computer Science & Programming, cover theme slate) has five units of two modules, one session per module, 20 quiz questions and 35 assessment tasks. No outline was supplied, so all objectives are authored. Topics: the agent loop, tools and function calling, context engineering, memory, workflow patterns, handoffs, MCP and A2A, evals, tracing, budgets and retries, security (prompt injection, OWASP Top 10 for Agentic Applications 2026) and working with coding agents.

**What was run.** Every plain-Python sample (a scripted stand-in model, so no API key is needed) was extracted from the lessons and run with Python 3, and its printed output matches the output shown in the lesson (11 blocks). **Not run:** the OpenAI Agents SDK snippet (`# not run`), because the `openai-agents` package was not installable in the authoring environment. Its names (`Agent`, `Runner.run_sync`, `function_tool`, `final_output`) come from the public SDK docs.

**Facts that change quickly:** the MCP specification version (2026-07-28 at the time of writing, stateless design, Agentic AI Foundation governance), A2A (reported at v1.0 in 2026 by a single source, so check), the OpenAI Agents SDK (pre-1.0; 0.26.0 was listed in November 2026) and the OWASP agentic list (published December 2025). The lessons tell learners to check current documentation. Content is authored draft text that needs expert review. The `SLUG_MOTIF` list in `web/src/components/ui.jsx` gained `agentic|ai agents` (code motif) so the title is not caught by the Engineering Statics truss rule. Names such as OpenAI, MCP, A2A and OWASP are trademarks of their owners.
