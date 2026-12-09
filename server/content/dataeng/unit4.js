import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Run pipelines reliably with orchestration, and protect trust with data quality checks and observability.',
  modules: {
    7: {
      summary: 'Orchestrating pipelines.',
      sessions: [{
        t: 'DAGs, schedules, retries and backfills',
        s: 'Model a pipeline as a DAG and use scheduling, retries and backfills safely.',
        md: `
## Why an orchestrator?
A pipeline has many steps that must run in the right order, on a schedule or when data arrives, with retries when something fails, and with visibility when nothing works. An **orchestrator** does this. Cron plus shell scripts breaks down quickly: no dependency graph, no retries, no history, no alerts.

## The DAG
A **DAG** (directed acyclic graph) is a set of **tasks** and the **dependencies** between them, with no loops.
\`\`\`text
extract_orders ---> load_raw ---> build_staging ---> build_marts ---> quality_checks ---> publish
\`\`\`
Each task should do **one thing** and be **idempotent**, so it can be retried or rerun for any date.

## Orchestration concepts
| Concept | Meaning |
| --- | --- |
| Schedule | When runs start (hourly, daily) or what event triggers them |
| Logical date (data interval) | The slice of data a run is responsible for, not the moment it started |
| Retries and timeouts | Automatic re-attempts with delays, and a limit so tasks do not hang |
| Backfill | Running a pipeline for past intervals, for example after fixing a bug |
| Sensors / asset triggers | Start work when a file or upstream dataset is ready, not at a guessed time |
| Alerting and SLAs | Tell a person when a run fails or is late |

**Parameterise by the data interval** (process "the day 2026-02-01") rather than "now". That is what makes backfills possible.

## Example with Apache Airflow
Apache Airflow is a widely used open-source orchestrator in which DAGs are written in Python. The example below is **illustrative and was not run** for this course; names and import paths change between versions, so check the documentation for the version you use.
\`\`\`python
# not run here: illustrative Airflow-style DAG
from datetime import datetime, timedelta
from airflow.sdk import DAG, task

with DAG(
    dag_id="daily_orders",
    schedule="@daily",
    start_date=datetime(2026, 1, 1),
    catchup=False,
    default_args={"retries": 2, "retry_delay": timedelta(minutes=5)},
) as dag:

    @task
    def extract(): ...

    @task
    def transform(): ...

    @task
    def check_quality(): ...

    extract() >> transform() >> check_quality()
\`\`\`
Airflow 3.0 (2025) was a major release. Its headline changes include DAG versioning (a run finishes with the version it started with), fully supported backfills, and a new task execution API with a Python Task SDK that separates task execution from the metadata database. Later 3.x releases keep adding features, such as asset partitioning in 3.2 and the 3.4 release in November 2026. Other orchestrators, such as Dagster and Prefect, share the same core ideas.

## Operating guidelines
1. **Idempotent, parameterised tasks.**
2. **Small tasks** with clear inputs and outputs. Do not pass large data through the orchestrator; pass references (paths, table names).
3. **Retries with backoff** for transient failures, but **fail fast** for logic errors.
4. **Secrets in a secrets manager**, not in DAG code.
5. **Test DAGs**: they should import without errors and have the dependencies you expect.
6. **Alert on failure and on lateness**, with an owner and a runbook.
7. Be careful with **catchup/backfill**: they can launch many runs at once. Know the setting before you deploy.
`,
        q: [
          mc('Why parameterise a task by the data interval (for example, the date to process) instead of "now"?', 'It makes reruns and backfills for past dates possible and repeatable', 'The same task can process any interval.', [
            ['It makes the task run faster', 'Speed is not the point.'],
            ['It removes the need for retries', 'Retries are still needed.'],
            ['It lets the task skip testing', 'Testing is still needed.'],
          ]),
          mc('What is a backfill?', 'Running a pipeline for past intervals, for example after fixing a bug', 'It reprocesses historical data.', [
            ['Deleting the oldest runs from the UI', 'That is housekeeping.'],
            ['A faster type of retry', 'Retries re-attempt a failed task; backfills run past intervals.'],
            ['A way to encrypt data', 'It is unrelated to encryption.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Data quality and observability.',
      sessions: [{
        t: 'Trust the numbers',
        s: 'Write data quality checks and monitor freshness, volume and lineage.',
        md: `
## Why quality needs engineering
Most data incidents are found by a **business user noticing a wrong dashboard**. Quality checks move that discovery into the pipeline, before bad data is published.

## Dimensions of data quality
| Dimension | Question | Example check |
| --- | --- | --- |
| Completeness | Is anything missing? | order_date is never NULL |
| Uniqueness | Are keys unique? | order_id appears once |
| Validity | Are values allowed? | status is one of paid, refunded, pending |
| Consistency | Do related datasets agree? | every order has a customer |
| Timeliness (freshness) | Is the data recent enough? | latest order is under 2 hours old |
| Accuracy | Does it match reality? | totals match the finance system |

## Checks in SQL
Each check is a query that should return **zero rows** (or a count of zero) when the data is healthy.
\`\`\`sql
CREATE TABLE customers (customer_id TEXT, name TEXT);
CREATE TABLE orders (order_id TEXT, customer_id TEXT, amount REAL, status TEXT);
INSERT INTO customers VALUES ('C1','Ana'),('C2','Ben');
INSERT INTO orders VALUES ('O1','C1',120,'paid'),('O2','C2',-5,'paid'),('O2','C2',90,'paid'),('O3','C9',40,'shipped'),('O4','C1',NULL,'paid');

-- uniqueness: duplicated order ids
SELECT order_id, COUNT(*) AS n FROM orders GROUP BY order_id HAVING COUNT(*) > 1;

-- completeness: missing amounts
SELECT order_id FROM orders WHERE amount IS NULL;

-- validity: negative amounts and unknown statuses
SELECT order_id FROM orders WHERE amount < 0 OR status NOT IN ('paid','refunded','pending');

-- referential integrity: orders whose customer does not exist
SELECT o.order_id FROM orders o LEFT JOIN customers c ON c.customer_id = o.customer_id WHERE c.customer_id IS NULL;
\`\`\`
With the sample rows, the checks find: order O2 duplicated; O4 with a missing amount; O2 with a negative amount and O3 with the unknown status "shipped"; and O3 whose customer C9 does not exist.

## Where and how to check
- At **ingestion**: schema, row counts, file completeness.
- After **transformation**: keys, ranges, referential integrity, reconciliation with the source.
- Before **publishing**: freshness and key business totals.
- Decide for each check whether failure should **block** the pipeline (critical) or only **warn**. Too many blocking checks cause alert fatigue; too few let bad data through.
- **Quarantine** bad rows in a separate table with the reason, instead of silently dropping them.

## Observability
Observability means seeing the health of your data and pipelines.
- **Freshness**: when did the table last update?
- **Volume**: today’s row count against the usual range. A sudden 80% drop is a signal even if no check failed.
- **Schema changes**: columns added, removed or retyped.
- **Distribution shifts**: nulls, ranges and category frequencies drifting.
- **Lineage**: which upstream tables feed this dashboard, and what a change would break.
- **Run history**: durations, retries, failures.

## Reliability targets
Agree **service level objectives**: "the daily revenue table is updated by 07:00 on 99% of days". Measure them, show them, and review misses. Give every important dataset an **owner**, documentation and an on-call route.

## Incidents
When something breaks: stop the bad data spreading, tell the consumers, fix and backfill, and write a short review of the cause and the check that would have caught it. Add that check.
`,
        q: [
          mc('A check for duplicate keys should normally return what when the data is healthy?', 'No rows', 'The query lists violations, so a healthy table returns none.', [
            ['Every row', 'That would mean every row is a violation.'],
            ['Exactly one row', 'A healthy table has no violations.'],
            ['A random sample', 'The check is deterministic.'],
          ]),
          mc('Why quarantine bad rows instead of silently dropping them?', 'You can inspect, fix and report them, and the data loss is visible', 'Silent drops hide problems.', [
            ['Quarantined rows are always correct', 'They are bad rows; the point is visibility.'],
            ['It makes the pipeline slower on purpose', 'Speed is not the reason.'],
            ['It avoids needing any tests', 'It complements tests.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Orchestration and Reliability',
    tasks: [
      mc('Why is cron with shell scripts weak for complex pipelines?', 'It has no dependency graph, retries, run history or alerting', 'Orchestrators provide these features.', [
        ['Cron cannot run at night', 'Cron can run at any time.'],
        ['Shell scripts cannot read files', 'Scripts can read files.'],
        ['Cron only works with Python', 'Cron runs any command.'],
      ]),
      mc('Which statement about retries is best?', 'Retry transient failures with backoff, but fail fast on logic errors', 'Retrying a deterministic bug wastes time.', [
        ['Retry every failure forever', 'Endless retries hide problems and waste resources.'],
        ['Never retry anything', 'Transient failures are common and often succeed on retry.'],
        ['Retry only on Sundays', 'Retries are not tied to weekdays.'],
      ]),
      mc('A table’s row count suddenly drops by 80% but no check failed. Which practice would have caught it?', 'Volume monitoring against the usual range', 'Observability signals complement rule-based checks.', [
        ['Renaming the table', 'Renaming does not detect changes.'],
        ['Removing all alerts', 'Alerts are how problems are noticed.'],
        ['Using a larger font in the dashboard', 'Fonts do not detect data problems.'],
      ]),
      mc('What is data lineage?', 'A map of which upstream sources feed a dataset or dashboard', 'Lineage shows the impact of a change.', [
        ['The history of who edited a SQL file', 'That is version control history.'],
        ['The size of a table in bytes', 'That is storage size.'],
        ['A list of table owners only', 'Owners are part of governance, not lineage.'],
      ]),
      tf('Passing large datasets through the orchestrator’s own message store is good practice.', false, 'This is not correct as stated.', 'Pass references such as paths or table names and keep the data in storage.'),
      tf('Every important dataset should have an owner.', true, 'Someone must be accountable for quality and incidents.', 'Ownership makes alerts and fixes actionable.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, describe the quality checks and monitoring you would add to a daily revenue pipeline so wrong numbers are caught before the CFO sees them. Include at least four checks or signals, what blocks the pipeline, and who is alerted.',
        scenario: 'Last month the revenue dashboard was wrong for two days because a source column changed type.',
        starter: 'I would add checks at three points in the pipeline. ',
        minWords: 70,
        checklist: ['At least four checks or signals', 'Says which checks block publishing', 'Includes schema or volume or freshness monitoring', 'Names an owner or alert route'],
        modelAnswer: 'I would add checks at three points in the pipeline. At ingestion I would check the schema and the row count against the usual range, which would have caught the changed column type. After transformation I would test that order ids are unique, amounts are not null and not negative, every order has a customer, and daily totals match the source system. Before publishing I would check freshness. Failures of uniqueness, schema and totals block the publish, while small distribution shifts only warn. Bad rows go to a quarantine table. Alerts go to the dataset owner on call, with a runbook, and a service level objective says the table must be ready by 07:00.',
        rubric: { criteria: [
          crit('checks', 'Checks', 'Names several checks.', 30, [
            K.any('checks', ['unique', 'null', 'negative', 'schema', 'row count', 'freshness', 'volume', 'totals', 'customer'], 'You named several checks.', 'Name at least four checks or signals.', 4),
          ]),
          crit('block', 'Block or warn', 'Says what blocks publishing.', 20, [
            K.any('block', ['block', 'warn', 'fail', 'stop'], 'You said what blocks or warns.', 'Say which checks block publishing.'),
          ]),
          crit('owner', 'Alerts and owner', 'Names an owner or alert route.', 15, [
            K.any('owner', ['owner', 'on call', 'alert', 'runbook', 'slo', 'service level'], 'You named an owner or alert route.', 'Say who is alerted.'),
          ]),
          crit('where', 'Placement', 'Places checks across the pipeline.', 15, [
            K.any('where', ['ingestion', 'after transformation', 'before publish', 'three points', 'source'], 'You placed checks across the pipeline.', 'Say where in the pipeline the checks run.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
