import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Transform data with layered, idempotent SQL, then understand distributed processing and streaming concepts.',
  modules: {
    5: {
      summary: 'Transforming data with SQL.',
      sessions: [{
        t: 'Layered, repeatable transformations',
        s: 'Write idempotent transformations, deduplicate records and handle late data.',
        md: `
## ETL and ELT
- **ETL**: extract, **transform**, then load. Transformation happens before the data reaches the warehouse.
- **ELT**: extract, **load** raw data, then transform **inside** the warehouse or lakehouse with SQL.

ELT is common today because cloud warehouses are powerful and cheap to scale, and keeping raw data lets you rerun transformations. ETL is still useful for sensitive-data masking before load or when the target cannot transform.

## Layered models
Structure transformations in steps, each a clear SQL model:
1. **Staging**: one model per source table, light cleaning (rename, cast, trim).
2. **Intermediate**: joins and business logic.
3. **Marts**: tables shaped for users (fact and dimension tables, metrics).
Tools such as dbt popularise this pattern: each model is a SELECT statement, with tests and documentation next to it, in version control.

## Deduplicate with ROW_NUMBER
Raw data often holds several versions of the same record. Keep the latest per key:
\`\`\`sql
CREATE TABLE raw_customers (customer_id TEXT, email TEXT, loaded_at TEXT);
INSERT INTO raw_customers VALUES
  ('C1', 'ana@old.example', '2026-01-01'),
  ('C1', 'ana@new.example', '2026-02-01'),
  ('C2', 'ben@example.com', '2026-01-15');

CREATE VIEW stg_customers AS
SELECT customer_id, email, loaded_at
FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY loaded_at DESC) AS rn
  FROM raw_customers
)
WHERE rn = 1;

SELECT * FROM stg_customers ORDER BY customer_id;
\`\`\`
The result keeps C1 with the newer email (loaded 2026-02-01) and C2. Note the explicit **tie-break**: if two rows could share the same \`loaded_at\`, add another column to the ORDER BY so the result is deterministic.

## Idempotent writes
A transformation is **idempotent** if running it twice gives the same result as running it once. Patterns:
- **Overwrite a partition**: delete the day’s rows and insert them again in one transaction.
- **Upsert / MERGE** on a key.
- **Replace the whole table** (fine for small tables).
Avoid plain \`INSERT\` appends in jobs that may be retried: a retry doubles the rows.

\`\`\`sql
CREATE TABLE daily_revenue (day TEXT, revenue REAL);

-- Run for 2026-02-01: the same two statements can be rerun safely
BEGIN;
DELETE FROM daily_revenue WHERE day = '2026-02-01';
INSERT INTO daily_revenue VALUES ('2026-02-01', 540.0);
COMMIT;

BEGIN;
DELETE FROM daily_revenue WHERE day = '2026-02-01';
INSERT INTO daily_revenue VALUES ('2026-02-01', 540.0);
COMMIT;

SELECT COUNT(*) AS rows_for_day FROM daily_revenue WHERE day = '2026-02-01';
\`\`\`
After two runs there is still **one** row for the day.

## Late-arriving and out-of-order data
Events can arrive hours or days late. Decide a policy:
- **Reprocess a window** (for example the last three days) every run.
- **Separate event time from load time** and keep both.
- Document how late data changes published numbers.

## Test transformations
Compare outputs with **known small inputs**, check row counts, uniqueness of keys and totals against the source, and keep the SQL in version control with code review.
`,
        q: [
          mc('What makes a transformation idempotent?', 'Running it twice leaves the same result as running it once', 'Retries then cannot create duplicates.', [
            ['It runs twice as fast the second time', 'Speed is not the definition.'],
            ['It can only be run once', 'Idempotent jobs can be rerun safely.'],
            ['It always appends rows', 'Plain appends duplicate rows on retry.'],
          ]),
          mc('Which query pattern keeps the latest record per customer?', 'ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY loaded_at DESC) and keep rn = 1', 'The newest row per key gets rank 1.', [
            ['SELECT DISTINCT * FROM raw_customers', 'DISTINCT removes only identical rows, not older versions.'],
            ['ORDER BY customer_id LIMIT 1', 'That returns one row for the whole table.'],
            ['GROUP BY email', 'Grouping by email does not pick the latest record per customer.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Distributed processing and streaming.',
      sessions: [{
        t: 'Partitions, shuffles, windows and guarantees',
        s: 'Explain how engines split work and how streams handle time and failure.',
        md: `
## Why distribute?
When data no longer fits one machine, engines such as Apache Spark, Trino, Flink or a cloud warehouse split data into **partitions** and process them in parallel on many workers. You do not need to run a cluster to understand the main ideas.

## Core ideas
- **Partition**: a slice of the data processed by one task.
- **Narrow operations** (filter, map) work on each partition independently and are cheap.
- **Wide operations** (group by, join, distinct, sort) need rows with the same key on the same worker, so data is **shuffled** across the network. Shuffles are usually the most expensive step.
- **Skew**: if one key (a very popular customer, or NULL) holds most rows, one task does most of the work and the job crawls.
- **Broadcast join**: if one side is small, copy it to every worker and avoid shuffling the large side.
- **Lazy execution**: many engines build a plan first and run it when you ask for a result, so they can optimise.

### Practical advice
1. Filter and select columns **early**.
2. Prefer columnar files and partition pruning.
3. Watch for skew and for too many or too few partitions.
4. Check the engine’s query plan before buying more machines.

## Streaming concepts
A **stream** is unbounded: new events keep arriving.

**Event time and processing time.** Event time is when something **happened**; processing time is when the system **sees** it. They differ because of network delays, offline devices and retries. Correct results use **event time**.

**Windows** group events over time:
| Window | Meaning |
| --- | --- |
| Tumbling | Fixed, non-overlapping intervals (every 5 minutes) |
| Sliding | Overlapping intervals (the last 10 minutes, updated every minute) |
| Session | Groups events separated by gaps of inactivity |

**Watermarks** say "we believe we have seen all events up to time T", so a window can be closed. Events later than the watermark are dropped, sent to a side output, or trigger a correction, depending on the design.

\`\`\`python
from collections import Counter
from datetime import datetime

events = ["2026-02-01 10:01:10", "2026-02-01 10:03:50", "2026-02-01 10:06:05", "2026-02-01 10:04:59"]

def tumbling_5min(ts):
    t = datetime.fromisoformat(ts)
    minute = (t.minute // 5) * 5
    return t.replace(minute=minute, second=0).strftime("%H:%M")

counts = Counter(tumbling_5min(e) for e in events)
print(sorted(counts.items()))
\`\`\`
Output: [('10:00', 3), ('10:05', 1)]. The last event arrived out of order but still lands in the right window because the window comes from **event time**.

## Delivery guarantees
| Guarantee | Meaning | Risk |
| --- | --- | --- |
| At-most-once | Never retried | Data can be lost |
| At-least-once | Retried until acknowledged | Duplicates can occur |
| Exactly-once (effect) | Each event affects the result once | Needs idempotent writes or transactional support |

In practice, build **at-least-once delivery with idempotent sinks** (writes that can be repeated safely, such as upserts keyed by event id). It is the most dependable route to correct results.
`,
        q: [
          mc('Why are wide operations such as joins and group-bys expensive in distributed engines?', 'They require shuffling rows with the same key to the same worker', 'Network data movement is costly.', [
            ['Because they must be written in Java', 'The language is not the reason.'],
            ['Because they delete the input', 'They do not delete inputs.'],
            ['Because they never run in parallel', 'They do run in parallel; shuffling is the cost.'],
          ]),
          mc('Why should streaming results use event time instead of processing time?', 'Delays and out-of-order arrival make processing time differ from when things happened', 'Event time reflects reality.', [
            ['Processing time is not recorded by computers', 'Computers record it easily.'],
            ['Event time is always a smaller number than processing time', 'Event time is usually earlier, but the reason to use it is correct results, not its size.'],
            ['Event time removes the need for windows', 'Windows are still needed.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Transformation and Processing',
    tasks: [
      mc('What is the main difference between ELT and ETL?', 'In ELT, data is loaded raw first and transformed inside the warehouse', 'ELT keeps raw data and uses warehouse compute for transformation.', [
        ['ELT never uses SQL', 'ELT relies heavily on SQL.'],
        ['ETL loads data without transforming it', 'ETL transforms before loading.'],
        ['They are the same thing', 'The order of transform and load differs.'],
      ]),
      mc('A daily job appends yesterday’s rows with a plain INSERT and is retried after a failure. What is the risk?', 'Duplicate rows for that day', 'A non-idempotent append doubles data on retry.', [
        ['No risk, SQL ignores duplicates', 'SQL inserts duplicates unless a constraint stops them.'],
        ['The table will be dropped', 'A retry does not drop the table.'],
        ['The columns will be renamed', 'Retries do not rename columns.'],
      ]),
      mc('What is data skew?', 'A few keys hold most of the rows, so one task does most of the work', 'Skew makes parallel jobs slow.', [
        ['A column with the wrong spelling', 'That is a quality problem, not skew.'],
        ['A compressed file', 'Compression is unrelated.'],
        ['A missing index', 'Skew concerns uneven key distribution.'],
      ]),
      mc('Which window type groups events separated by gaps of inactivity?', 'Session window', 'Session windows close after a period with no events.', [
        ['Tumbling window', 'Tumbling windows have fixed intervals.'],
        ['Sliding window', 'Sliding windows overlap with fixed length.'],
        ['Static window', 'This is not a standard window type.'],
      ]),
      tf('At-least-once delivery combined with idempotent writes is a practical route to correct results.', true, 'Retries ensure nothing is lost, and idempotent sinks absorb duplicates.', 'This is the common engineering approach.'),
      tf('Filtering rows late in a pipeline is as efficient as filtering early.', false, 'This is not correct as stated.', 'Filtering and selecting columns early reduces the data moved and processed in later steps.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, design the daily transformation that builds a daily_revenue table from raw order events that may contain duplicates and late updates. Describe the layers, how you deduplicate, how you make the job safe to retry and how you handle late data.',
        scenario: 'Finance complains that the daily revenue numbers change after a failed job was retried.',
        starter: 'I would build the pipeline in layers. ',
        minWords: 70,
        checklist: ['Uses layers (staging then mart)', 'Deduplicates by key', 'Makes the write idempotent', 'Has a late data policy'],
        modelAnswer: 'I would build the pipeline in layers. A staging model casts and renames the raw events and keeps the latest version of each order using ROW_NUMBER over the order id, ordered by load time. A mart model then sums the amount by day into daily_revenue. The job writes by replacing the day’s partition inside one transaction, so a retry produces the same result and not extra rows. For late data, each run reprocesses the last three days, and we document that the numbers for those days may change until they are closed. I would add tests for unique order ids and compare the daily totals with the source.',
        rubric: { criteria: [
          crit('lay', 'Layers', 'Uses layers.', 20, [
            K.any('lay', ['layer', 'staging', 'mart', 'intermediate'], 'You used layers.', 'Describe staging and mart layers.'),
          ]),
          crit('dedupe', 'Deduplication', 'Deduplicates by key.', 20, [
            K.any('dedupe', ['row_number', 'dedup', 'latest', 'unique'], 'You deduplicated by key.', 'Explain how you keep the latest record per key.'),
          ]),
          crit('idem', 'Idempotent write', 'Makes writes safe to retry.', 25, [
            K.any('idem', ['idempotent', 'replace', 'overwrite', 'upsert', 'retry', 'transaction'], 'You made the write safe to retry.', 'Explain an idempotent write such as replacing a partition.'),
          ]),
          crit('late', 'Late data', 'Handles late data.', 15, [
            K.any('late', ['late', 'reprocess', 'window', 'three days', 'last '], 'You handled late data.', 'State a late data policy.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
