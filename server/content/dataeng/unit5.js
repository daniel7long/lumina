import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Secure and govern data, control cost, and design a pipeline from requirements to review.',
  modules: {
    9: {
      summary: 'Security, privacy, governance and cost.',
      sessions: [{
        t: 'Protect the data, know the data, pay for what you need',
        s: 'Apply least privilege, masking, retention, governance and cost controls.',
        md: `
## Security basics
- **Least privilege**: give each person and each service only the access it needs. Prefer **roles** over individual grants, and review them.
- **Authentication and secrets**: use single sign-on and service identities. Keep passwords and keys in a **secrets manager**, never in code, notebooks or DAG files.
- **Encryption** in transit (TLS) and at rest.
- **Network controls**: private connectivity, allow-lists.
- **Audit logs**: record who read or changed what.
- **Separate environments**: development, test and production, with production data protected.

## Personal and sensitive data
Pipelines often carry **personally identifiable information (PII)** such as names, emails, phone numbers and locations.
| Technique | What it does | Caveat |
| --- | --- | --- |
| Minimisation | Do not collect or copy fields you do not need | The safest data is data you never stored |
| Masking | Hide part of a value (a***@example.com) | Masked data may still identify someone in combination |
| Hashing | Replace a value with a one-way digest | Hashing low-variety values (such as phone numbers) can be reversed by guessing; use a keyed hash or tokenisation |
| Tokenisation | Replace a value with a token; keep the mapping in a secured vault | Needs a protected mapping service |
| Aggregation | Publish totals, not individual rows | Very small groups can still reveal individuals |

Privacy and data protection laws (for example the EU’s GDPR or California’s CCPA) can require a lawful basis, retention limits, and the ability to delete or export a person’s data. **Rules differ by country and sector: ask your legal or privacy team and the data owner** instead of guessing.

## Retention and deletion
Decide how long each dataset is kept, and automate deletion or archiving. Make sure deletion requests reach **copies**: raw layers, backups, derived tables and exports.

## Governance
Governance is how an organisation makes data **findable, understood and trustworthy**.
- A **catalogue** with descriptions, owners and sensitivity labels.
- **Data ownership** and stewardship.
- **Data contracts**: an agreement between producer and consumer on schema, meaning, quality and freshness, so producers do not break consumers by surprise.
- **Access requests** with approval and expiry.
- **Documented definitions**: one agreed meaning for "revenue" or "active user".

## Cost control
Cloud data platforms bill for storage, compute and data movement. A few habits save a lot:
1. **Select only the columns you need** and avoid \`SELECT *\` on wide tables.
2. **Filter on partition columns** so queries prune data.
3. Use **columnar formats** and compaction to avoid small files.
4. **Lifecycle rules** that move old data to cheaper storage and delete what is no longer needed.
5. **Right-size and auto-stop** compute; schedule heavy jobs for suitable times.
6. **Avoid recomputing**: incremental models, caching and materialised results.
7. **Tag resources by team**, set **budgets and alerts**, and review the biggest queries and tables regularly.
Do not guess costs: use your provider’s calculator and billing reports, and ask before creating paid resources.
`,
        q: [
          mc('Why is hashing a phone number with a plain hash not always enough to protect it?', 'There are few possible phone numbers, so an attacker can hash many guesses and match them', 'Low-variety values can be reversed by guessing; use keyed hashing or tokenisation.', [
            ['Hash functions can be reversed by simple subtraction', 'Hashes are one-way; the weakness is guessable inputs.'],
            ['Hashed values are longer than the original', 'Length is not the issue.'],
            ['Databases cannot store hashes', 'They can store them.'],
          ]),
          mc('What is a data contract?', 'An agreement between a data producer and its consumers about schema, meaning, quality and freshness', 'It prevents surprise breaking changes.', [
            ['A legal contract with the cloud provider only', 'A data contract is between producers and consumers of data.'],
            ['A file format', 'It is an agreement, not a format.'],
            ['A type of encryption', 'It is unrelated to encryption.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Designing a pipeline end to end.',
      sessions: [{
        t: 'From requirements to a reviewed design',
        s: 'Turn requirements into a pipeline design and review it with a checklist.',
        md: `
## Start with questions, not tools
Before choosing technology, ask:
1. **Who uses the data, and for what decision?**
2. **What freshness** do they need (seconds, hours, a day)?
3. **How much data** now, and how fast is it growing?
4. **What are the sources**, and how can we read them safely (API, database, files)?
5. **What quality** is required, and what is the cost of a wrong number?
6. **What is sensitive**, and who may see it?
7. **What happens when it fails**, and who gets the alert?
8. **What can the team operate** and afford?

## Example: daily sales reporting
**Requirement:** Finance needs daily revenue by region by 07:00, accurate to the cent, from the shop’s order database and a payments API. Customer emails must not appear in reports.

**Design**
\`\`\`text
Order DB (hourly incremental, watermark + overlap) --\\
                                                      >--> raw (Parquet, partitioned by date, unchanged)
Payments API (daily, paginated, retried) -------------/
raw --> staging (typed, deduplicated, emails hashed with a keyed hash)
    --> marts: fact_orders, dim_customer (SCD2), dim_date, daily_revenue
    --> checks: unique order ids, no NULL amounts, customers exist, totals match payments
    --> publish: BI tool reads daily_revenue
Orchestrator: daily DAG at 04:00, retries, alert to #data-oncall, SLO: ready by 07:00 on 99% of days
\`\`\`
**Why this shape:** incremental load keeps the order database fast; raw is kept so bugs can be fixed by reprocessing; idempotent daily writes make retries and backfills safe; checks block publishing when totals disagree; PII is minimised early.

## Design review checklist
1. **Requirements**: consumers, decision, freshness, volume written down.
2. **Ingestion**: full, incremental or CDC chosen; deletes and late data handled.
3. **Storage**: raw kept; formats and partitioning justified; retention defined.
4. **Modelling**: grain declared; keys defined; history (SCD) decided.
5. **Transformation**: layered, idempotent, tested.
6. **Orchestration**: dependencies, retries, backfill plan, alerting, owner.
7. **Quality**: checks, blocking rules, quarantine, reconciliation.
8. **Security and privacy**: least privilege, secrets, PII handling, retention.
9. **Cost**: estimates, budgets, lifecycle rules.
10. **Operations**: monitoring, runbook, documentation, data contract with sources.

## Build in small steps
Ship the thinnest end-to-end slice first (one source, one table, one check, one dashboard), run it for a while, then widen it. A small pipeline that is **tested, monitored and trusted** is worth more than a large one nobody believes.
`,
        q: [
          mc('Why keep raw data and make daily writes idempotent?', 'Bugs can be fixed by reprocessing, and retries and backfills do not create duplicates', 'Both support safe recovery.', [
            ['To make dashboards prettier', 'It is about reliability, not appearance.'],
            ['Because auditors forbid transformations', 'Transformations are allowed.'],
            ['To avoid using a schedule', 'Schedules are still needed.'],
          ]),
          mc('What is the best first step when designing a pipeline?', 'Clarify who uses the data, what freshness and quality they need, and what is sensitive', 'Requirements drive the technology choices.', [
            ['Choose the newest tool', 'Tools should follow requirements.'],
            ['Write the dashboard colours', 'That is much later.'],
            ['Buy the largest cluster', 'Capacity should follow measured needs and budget.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Operating Data Platforms',
    tasks: [
      mc('What does least privilege mean?', 'Each user or service gets only the access it needs', 'This limits damage from mistakes and compromised accounts.', [
        ['Everyone gets admin access to avoid delays', 'That is the opposite.'],
        ['Access is never reviewed', 'Access should be reviewed regularly.'],
        ['Only the CEO can read data', 'Least privilege is about need, not rank.'],
      ]),
      mc('Where should database passwords and API keys be stored?', 'In a secrets manager, injected at run time', 'Secrets must stay out of code and logs.', [
        ['In the DAG file for convenience', 'They can leak through version control.'],
        ['In a shared spreadsheet', 'That is insecure.'],
        ['In the table column comments', 'Metadata is widely readable.'],
      ]),
      mc('Which habit reduces cloud query cost?', 'Selecting only needed columns and filtering on partition columns', 'Less data scanned means less cost.', [
        ['Using SELECT * on wide tables', 'It scans more columns than needed.'],
        ['Running every job every minute', 'Needless frequency raises cost.'],
        ['Keeping every file forever on the fastest storage', 'Lifecycle rules reduce cost.'],
      ]),
      mc('A person asks for their personal data to be deleted. What must you remember?', 'The data may exist in raw layers, backups and derived tables, so check the legal rules and all copies', 'Deletion has to reach every copy as the law and policy require.', [
        ['Delete only the dashboard', 'Copies would remain.'],
        ['Ignore it because pipelines are automatic', 'Requests need handling.'],
        ['Rename the table', 'Renaming does not delete data.'],
      ]),
      tf('Masked or pseudonymised data can still identify people when combined with other fields.', true, 'Combinations of fields can re-identify individuals.', 'Treat such data carefully and apply access controls.'),
      tf('You should guess cloud costs instead of using the provider’s calculator and billing reports.', false, 'This is not correct as stated.', 'Use real pricing tools and billing data, and ask before creating paid resources.'),
      wr({
        points: 20,
        prompt: 'In about 90–130 words, design a pipeline for this requirement: the marketing team needs a daily table of signups by country by 08:00 from the application database; emails must not appear; the data may be needed again for reprocessing. Describe ingestion, storage, transformation, quality checks, orchestration and security.',
        scenario: 'You are presenting the design to a review panel.',
        starter: 'I would load new and changed signups incrementally from the application database every night. ',
        minWords: 80,
        checklist: ['Ingestion pattern', 'Raw storage kept and a transformed table', 'Quality checks', 'Orchestration with alerts', 'PII handling'],
        modelAnswer: 'I would load new and changed signups incrementally from the application database every night using a watermark with a small overlap, and write them to raw storage as Parquet partitioned by date, unchanged, so we can reprocess later. A staging model deduplicates signups by id and drops or hashes the email with a keyed hash, and a mart model counts signups by country per day, replacing the day’s partition so retries are safe. Checks test that ids are unique, country is not null and the count matches the source, and failures block publishing. A daily orchestrated job retries on failure and alerts the data owner, with a goal of finishing by 08:00. Access follows least privilege and credentials sit in a secrets manager.',
        rubric: { criteria: [
          crit('ing', 'Ingestion', 'Chooses a load pattern.', 15, [
            K.any('ing', ['incremental', 'watermark', 'cdc', 'change data capture'], 'You chose an incremental pattern.', 'Name the ingestion pattern.'),
          ]),
          crit('store', 'Storage and transform', 'Keeps raw and builds a table.', 20, [
            K.any('raw', ['raw', 'parquet', 'partition', 'reprocess'], 'You kept raw data.', 'Say that raw data is kept.'),
            K.any('xf', ['staging', 'mart', 'deduplicate', 'replace', 'idempotent'], 'You described the transformation.', 'Describe the staging and mart steps.'),
          ]),
          crit('dq', 'Quality checks', 'Names quality checks.', 15, [
            K.any('dq', ['unique', 'not null', 'check', 'count matches', 'block'], 'You named quality checks.', 'Name checks and whether they block.'),
          ]),
          crit('orch', 'Orchestration', 'Schedules, retries and alerts.', 15, [
            K.any('orch', ['orchestrat', 'retry', 'retries', 'alert', 'schedule', 'daily job'], 'You described orchestration.', 'Mention scheduling, retries and alerts.'),
          ]),
          crit('pii', 'PII and security', 'Handles the email.', 15, [
            K.any('pii', ['hash', 'drop', 'email', 'least privilege', 'secrets'], 'You handled PII and access.', 'Say how the email is protected.'),
          ]),
          crit('length', 'Length', 'Writes at least 80 words.', 20, [
            K.words('len', 80, 'Your answer has enough detail.', 'Add more detail to reach about 90 words.'),
          ]),
        ] },
      }),
    ],
  },
};
