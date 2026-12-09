import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Understand the data lifecycle and the engineer’s role, then model data for analytics with star schemas.',
  modules: {
    1: {
      summary: 'The data lifecycle and the engineer’s role.',
      sessions: [{
        t: 'From source systems to useful data',
        s: 'Describe the data lifecycle and compare batch with streaming and OLTP with OLAP.',
        md: `
## What data engineers do
A **data engineer** builds and runs the systems that move data from where it is created to where people and programs use it, and keeps that data **reliable, timely, secure and affordable**. Analysts and data scientists depend on this work: a model or dashboard is only as good as the pipeline beneath it.

*This course is tool-neutral. Tool names are trademarks of their owners and the course is not affiliated with them. Tools and versions change quickly: check current documentation.*

## The data lifecycle
| Stage | Question | Examples |
| --- | --- | --- |
| Generation | Where does data come from? | Application databases, event logs, sensors, third-party APIs, files |
| Ingestion | How does it get in? | Batch exports, API pulls, change data capture, message queues |
| Storage | Where does it live? | Object storage, databases, data warehouses |
| Transformation | How is it cleaned and shaped? | SQL models, Spark jobs, stream processors |
| Serving | Who uses it? | Dashboards, reports, machine learning, reverse ETL into applications |

Running through every stage are the **undercurrents**: security, data management and governance, orchestration, monitoring, and software engineering practice (version control, testing, deployment).

## Batch and streaming
- **Batch**: process a bounded chunk of data on a schedule (for example, yesterday’s orders at 02:00). Simple, efficient, and good when hours of delay are acceptable.
- **Streaming**: process events continuously as they arrive (for example, card-fraud signals). Lower latency, but harder to build and operate.

Choose by the **freshness the business actually needs**, not by fashion. "Real time" often means "within five minutes", which a frequent micro-batch can deliver.

## OLTP and OLAP
| | OLTP (transactions) | OLAP (analytics) |
| --- | --- | --- |
| Purpose | Run the application: place an order, update a profile | Answer questions across lots of data |
| Access pattern | Read or write a few rows by key | Scan many rows, a few columns |
| Typical storage | Row-oriented relational database | Column-oriented warehouse or lakehouse |
| Normalisation | High | Often denormalised |

Running heavy analytics directly on the application database can **slow the application**. This is the main reason pipelines copy data into an analytical system.

## A first mental model
\`\`\`text
Sources  ->  Ingest  ->  Raw storage  ->  Transform  ->  Curated tables  ->  Dashboards / ML
(app DB,     (batch,     (kept as        (SQL, Spark)   (tested, documented)
 APIs,       CDC,        received)
 files)      streams)
\`\`\`
Keeping the **raw data unchanged** lets you replay and fix transformations later.
`,
        q: [
          mc('Why is analytical work usually moved off the application database?', 'Heavy scans can slow the application, and analytical systems are built for them', 'OLTP and OLAP have different access patterns.', [
            ['Because application databases cannot store numbers', 'They store numbers fine.'],
            ['Because analytics needs no storage', 'Analytics needs storage and compute.'],
            ['Because SQL does not work on application databases', 'SQL works; the issue is load and design.'],
          ]),
          mc('How should you decide between batch and streaming?', 'By the freshness the business actually needs and the cost of complexity', 'Streaming is harder to build and run, so use it only when needed.', [
            ['Always choose streaming because it is newer', 'It adds complexity and cost.'],
            ['Always choose batch because streaming does not exist', 'Streaming is widely used.'],
            ['By the file extension of the data', 'The extension does not decide the processing style.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Data modelling for analytics.',
      sessions: [{
        t: 'Normalisation, star schemas and slowly changing dimensions',
        s: 'Design facts and dimensions and handle changing attributes.',
        md: `
## Normalised versus denormalised
**Normalisation** stores each fact once, in the right table, to avoid duplicated data and update errors. It suits **transactional** systems.

For analytics we often **denormalise** on purpose: fewer joins, simpler queries and faster scans, at the cost of some repeated data.

## The star schema
A **star schema** has one central **fact table** surrounded by **dimension tables**.

| Table type | Holds | Example |
| --- | --- | --- |
| Fact | Measurable events, one row per event at a chosen **grain**, with foreign keys and numeric **measures** | fact_orders: one row per order line with quantity and amount |
| Dimension | Descriptive attributes used to filter and group | dim_customer, dim_product, dim_date |

The **grain** is the most important decision: *what does one row of the fact table mean?* Declare it first ("one row per order line"). Mixing grains in one table produces wrong totals.

\`\`\`sql
CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_id TEXT, name TEXT, region TEXT);
CREATE TABLE dim_date (date_key INTEGER PRIMARY KEY, full_date TEXT, month TEXT, year INTEGER);
CREATE TABLE fact_orders (order_id TEXT, customer_key INTEGER, date_key INTEGER, amount REAL);

INSERT INTO dim_customer VALUES (1,'C1','Ana','East'),(2,'C2','Ben','West'),(3,'C3','Chen','East');
INSERT INTO dim_date VALUES (20260105,'2026-01-05','2026-01',2026),(20260202,'2026-02-02','2026-02',2026);
INSERT INTO fact_orders VALUES ('O1',1,20260105,120),('O2',2,20260105,90),('O3',3,20260202,50),('O4',1,20260202,150);

SELECT d.month, c.region, SUM(f.amount) AS revenue
FROM fact_orders f
JOIN dim_customer c ON c.customer_key = f.customer_key
JOIN dim_date d ON d.date_key = f.date_key
GROUP BY d.month, c.region
ORDER BY d.month, c.region;
\`\`\`
Result: 2026-01 East 120 and West 90; 2026-02 East 200. Every question has the same shape: join the fact to the dimensions you need, filter, group and sum.

## Surrogate keys
A **surrogate key** (\`customer_key\`) is a warehouse-generated integer that identifies a dimension row. It protects the warehouse from changes to source ids and supports history (below).

## Slowly changing dimensions (SCD)
Attributes change: a customer moves from East to West. What should last year’s revenue show?
| Type | Approach | Effect |
| --- | --- | --- |
| Type 1 | Overwrite the old value | Simple, but history is lost: past sales appear under the new region |
| Type 2 | Add a new row with validity dates and a current flag | History is kept: past sales stay with the old region |

\`\`\`text
customer_key | customer_id | region | valid_from  | valid_to   | is_current
1            | C1          | East   | 2025-01-01  | 2026-02-28 | false
4            | C1          | West   | 2026-03-01  | 9999-12-31 | true
\`\`\`
Choose Type 2 when the business needs history to be accurate **as it was at the time**.

## Other modelling styles
You may also meet one-big-table designs (very wide, denormalised tables) and Data Vault modelling (hubs, links and satellites for integrating many sources). Choose by team skills, query patterns and change frequency, not by dogma.
`,
        q: [
          mc('What is the grain of a fact table?', 'What one row of the table represents', 'Declaring the grain first prevents mixed-grain errors.', [
            ['The file size of the table', 'Size is unrelated.'],
            ['The number of dimension tables', 'The count of dimensions is not the grain.'],
            ['The name of the database', 'The database name is irrelevant.'],
          ]),
          mc('A customer moves from East to West. Which approach keeps past sales under East?', 'Slowly changing dimension Type 2 (add a new row with validity dates)', 'Type 2 preserves history.', [
            ['Type 1 (overwrite the value)', 'It moves past sales to West and loses history.'],
            ['Delete the customer', 'Deleting breaks the fact rows.'],
            ['Change the fact table grain', 'The grain does not solve changing attributes.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · Foundations of Data Engineering',
    tasks: [
      mc('Which stage of the data lifecycle covers cleaning and reshaping data?', 'Transformation', 'Transformation turns raw data into usable tables.', [
        ['Generation', 'Generation is where data is created.'],
        ['Serving', 'Serving is delivering data to users.'],
        ['Ingestion', 'Ingestion is bringing data in.'],
      ]),
      mc('Which workload fits OLAP?', 'Summing revenue by region across millions of rows', 'OLAP scans many rows and few columns.', [
        ['Updating one customer’s address', 'That is a typical OLTP transaction.'],
        ['Placing a single order', 'That is a transaction.'],
        ['Checking a password', 'That is an OLTP lookup.'],
      ]),
      mc('Why keep raw data unchanged in storage?', 'You can replay and fix transformations later', 'Raw data is the source of truth for reprocessing.', [
        ['Raw data is always smaller', 'It is often larger.'],
        ['Transformations are not allowed', 'They are allowed; they run on copies.'],
        ['It removes the need for backups', 'Backups are still needed.'],
      ]),
      mc('In a star schema, which table holds descriptive attributes used to filter and group?', 'A dimension table', 'Dimensions describe who, what, where and when.', [
        ['The fact table', 'Facts hold events and measures.'],
        ['The staging table', 'Staging tables hold raw loaded data.'],
        ['The log file', 'A log is not a dimension.'],
      ]),
      tf('Streaming is always better than batch.', false, 'This is not correct as stated.', 'Streaming lowers latency but adds complexity and cost; batch is often enough.'),
      tf('Declaring the grain of a fact table helps prevent wrong totals.', true, 'Mixed grains cause double counting.', 'The grain says what one row means, which keeps aggregations correct.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, design a small star schema for an online bookshop that wants revenue by month, category and customer region. State the grain, the fact table measures and the dimension tables.',
        scenario: 'Analysts currently query the application database directly and it slows the website.',
        starter: 'I would declare the grain first: one row per order line. ',
        minWords: 70,
        checklist: ['States the grain', 'Names measures in the fact table', 'Names dimensions (date, product or category, customer)', 'Explains why not the application database'],
        modelAnswer: 'I would declare the grain first: one row per order line. The fact table, fact_order_lines, holds foreign keys to the dimensions and the measures quantity and line amount. The dimensions are dim_date for month and year, dim_product for title and category, and dim_customer for the customer region. Analysts then join the fact to the dimensions they need and sum the amount. Moving this into a separate analytical store also stops heavy queries from slowing the website, because the application database is built for small transactions. If customers can change region, I would use a Type 2 dimension to keep history.',
        rubric: { criteria: [
          crit('grain', 'Grain', 'States the grain.', 25, [
            K.any('grain', ['grain', 'one row per'], 'You stated the grain.', 'State what one row of the fact table means.'),
          ]),
          crit('facts', 'Measures', 'Names measures.', 20, [
            K.any('facts', ['measure', 'amount', 'quantity', 'revenue'], 'You named measures.', 'Name the numeric measures.'),
          ]),
          crit('dims', 'Dimensions', 'Names dimensions.', 20, [
            K.any('dims', ['dim_', 'dimension', 'date', 'category', 'customer'], 'You named dimensions.', 'Name the dimension tables.', 2),
          ]),
          crit('why', 'Reasoning', 'Explains why a separate store.', 15, [
            K.any('why', ['website', 'application database', 'slow', 'transaction', 'separate'], 'You explained why.', 'Explain why not query the application database.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
