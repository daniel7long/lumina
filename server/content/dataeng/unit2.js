import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Ingest data with full, incremental and change-data-capture patterns, choose file formats, and understand lakes, warehouses and lakehouses.',
  modules: {
    3: {
      summary: 'Ingestion patterns and file formats.',
      sessions: [{
        t: 'Getting data in, and in what shape',
        s: 'Compare full loads, incremental loads and CDC, and choose a file format.',
        md: `
## Three ways to load
| Pattern | How it works | Good for | Watch out for |
| --- | --- | --- | --- |
| Full load | Copy the whole source table each time | Small tables, simple sources | Cost grows with size |
| Incremental load | Copy only rows that are new or changed since the last run | Large tables | Deletes and late updates are easy to miss |
| Change data capture (CDC) | Read the source database’s change log: inserts, updates **and deletes** | Near-real-time copies, capturing deletes | More setup; needs source access and care with schema changes |

## An incremental load with a watermark
A **watermark** records how far you have loaded, such as the largest \`updated_at\` seen.
\`\`\`python
import sqlite3

src = sqlite3.connect(":memory:")
dst = sqlite3.connect(":memory:")
src.executescript("""
CREATE TABLE orders (id INTEGER PRIMARY KEY, amount REAL, updated_at TEXT);
INSERT INTO orders VALUES (1, 120, '2026-01-05'), (2, 80, '2026-01-20'), (3, 200, '2026-02-02');
""")
dst.executescript("""
CREATE TABLE orders (id INTEGER PRIMARY KEY, amount REAL, updated_at TEXT);
CREATE TABLE load_state (name TEXT PRIMARY KEY, watermark TEXT);
""")

def load_increment():
    row = dst.execute("SELECT watermark FROM load_state WHERE name = 'orders'").fetchone()
    mark = row[0] if row else "1970-01-01"
    rows = src.execute("SELECT id, amount, updated_at FROM orders WHERE updated_at > ?", (mark,)).fetchall()
    for r in rows:
        dst.execute("INSERT INTO orders VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET amount = excluded.amount, updated_at = excluded.updated_at", r)
    if rows:
        new_mark = max(r[2] for r in rows)
        dst.execute("INSERT INTO load_state VALUES ('orders', ?) ON CONFLICT(name) DO UPDATE SET watermark = excluded.watermark", (new_mark,))
    dst.commit()
    return len(rows)

print(load_increment())                       # first run loads 3 rows
src.execute("UPDATE orders SET amount = 95, updated_at = '2026-02-10' WHERE id = 2")
src.execute("INSERT INTO orders VALUES (4, 60, '2026-02-11')")
print(load_increment())                       # second run loads 2 rows: the change and the new row
print(load_increment())                       # third run loads 0 rows
print(dst.execute("SELECT id, amount FROM orders ORDER BY id").fetchall())
\`\`\`
Output: 3, 2, 0, then the table has four rows with order 2 updated to 95. Note the **upsert** (\`ON CONFLICT ... DO UPDATE\`): rerunning a load does not create duplicates, which makes it **idempotent**.

### What incremental loads miss
- **Deleted rows**: a deleted source row never shows up with a newer \`updated_at\`. Use CDC, soft deletes or periodic full comparisons.
- **Rows whose \`updated_at\` is not maintained** by the application.
- **Clock and timing issues**: a row committed late with an older timestamp can be skipped. Many teams re-read a small overlap window and rely on the upsert to avoid duplicates.

## Loading from APIs
APIs return pages. Follow the pagination, respect rate limits, retry with backoff, and store the raw responses. (See the API Design course for how these features are designed.)

## File formats
| Format | Type | Strengths | Weaknesses |
| --- | --- | --- | --- |
| CSV | Row text | Universal, human readable | No types, delimiter and quoting problems, encoding issues, no nested data |
| JSON / JSON Lines | Row text | Nested data, flexible | Verbose, no enforced schema, slow to scan |
| Avro | Row binary with schema | Compact, schema evolution, popular for streaming | Not human readable |
| Parquet | Columnar binary | Typed, compressed, fast to read a few columns, splittable | Not suited to row-by-row updates |

**Columnar formats** store each column together, so a query that needs two columns of fifty reads only those two, and similar values compress well. This is why analytical stores favour Parquet-like formats.

## Schema drift
Sources change: a column is added, renamed or retyped. Plan for it: record the schema, detect changes, and decide whether to fail, adapt or quarantine.
`,
        q: [
          mc('Why can an incremental load based on updated_at miss deleted rows?', 'A deleted row no longer exists to carry a newer updated_at', 'Use CDC, soft deletes or a periodic comparison to find deletes.', [
            ['Because deleted rows are always copied twice', 'Deleted rows are simply absent from the source.'],
            ['Because updated_at only works for numbers', 'The type is not the problem.'],
            ['Because incremental loads copy the whole table', 'That describes a full load.'],
          ]),
          mc('Why does an upsert (ON CONFLICT ... DO UPDATE) make a load safer to rerun?', 'Re-running it updates existing rows instead of creating duplicates', 'The load becomes idempotent.', [
            ['It deletes the destination table first', 'An upsert does not delete the table.'],
            ['It makes the source faster', 'It acts on the destination.'],
            ['It converts CSV to Parquet', 'File format is unrelated.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Lakes, warehouses and lakehouses.',
      sessions: [{
        t: 'Where the data lives',
        s: 'Distinguish lakes, warehouses and lakehouses, and use partitioning and table formats sensibly.',
        md: `
## Three storage styles
| | Data lake | Data warehouse | Lakehouse |
| --- | --- | --- | --- |
| Holds | Files of any kind in cheap object storage | Structured tables managed by the warehouse | Open files in object storage with a table layer on top |
| Schema | Applied when reading ("schema on read") | Enforced when writing ("schema on write") | Enforced by the table format |
| Strength | Cheap, flexible, keeps raw data | Fast SQL, governance, concurrency | Combines open storage with warehouse-like reliability |
| Risk | Becomes a "data swamp" without catalogue and ownership | Cost and lock-in if data is hard to export | Needs a catalogue and table-maintenance discipline |

Many organisations use more than one. The right choice depends on data types, users, skills and budget.

## Layers
A common convention is to organise data in **layers** so that each has a clear job:
- **Raw / bronze**: data as received.
- **Cleaned / silver**: deduplicated, typed, validated.
- **Curated / gold**: business-ready tables and metrics.
The names are a convention, not a standard. What matters is that quality and meaning **increase** as data moves through.

## Partitioning
**Partitioning** splits a table into pieces by a column, usually a date, so queries that filter on that column read only the matching pieces (**partition pruning**).
\`\`\`text
orders/
  order_date=2026-01-05/part-000.parquet
  order_date=2026-01-06/part-000.parquet
\`\`\`
Guidelines:
- Partition by a column used in **filters** (often a date).
- Avoid **too many tiny partitions or files**: the "small files problem" slows reads and raises costs. Aim for files of a sensible size (often tens to hundreds of megabytes, depending on the engine).
- Avoid partitioning by a column with huge cardinality (such as user id).
- A query that does not filter on the partition column scans everything.

## Table formats
Raw files in object storage have no transactions: two writers can collide and readers can see half-written data. **Open table formats** such as Apache Iceberg, Delta Lake and Apache Hudi add a metadata layer that provides:
- **ACID transactions** on files in object storage,
- **Schema evolution** (add or rename columns safely),
- **Time travel** (query an earlier version of the table),
- Efficient planning (metadata instead of listing thousands of files).
Details differ between formats and engines, so check the documentation of the one you use.

## Choosing: questions to ask
1. Who queries the data, and how fast must it be?
2. How much data, and how fast does it grow?
3. Do we need to keep raw data and reprocess it?
4. What are our governance and security needs?
5. What can our team operate?
`,
        q: [
          mc('What is partition pruning?', 'Reading only the partitions that match a query’s filter', 'A filter on the partition column lets the engine skip other partitions.', [
            ['Deleting old partitions automatically', 'That is a retention rule, not pruning.'],
            ['Compressing all partitions into one file', 'Pruning skips data; it does not merge files.'],
            ['Encrypting each partition', 'Encryption is a separate security feature.'],
          ]),
          mc('What do open table formats such as Iceberg and Delta Lake add to files in object storage?', 'A metadata layer with transactions, schema evolution and time travel', 'This brings warehouse-like reliability to open files.', [
            ['A new programming language', 'They are storage formats, not languages.'],
            ['Automatic dashboards', 'Dashboards are separate tools.'],
            ['Free unlimited storage', 'Storage is still paid for.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Ingestion and Storage',
    tasks: [
      mc('Which load pattern copies only rows changed since the last run?', 'Incremental load', 'It uses a watermark or change log.', [
        ['Full load', 'It copies everything each time.'],
        ['Schema on read', 'That is a storage approach, not a load pattern.'],
        ['Partition pruning', 'That is a query optimisation.'],
      ]),
      mc('Which method can capture deleted rows from a source database?', 'Change data capture from the change log', 'CDC records deletes as events.', [
        ['An updated_at watermark alone', 'A deleted row has no new timestamp to read.'],
        ['Sorting the CSV file', 'Sorting does not detect deletes.'],
        ['Adding a column to the warehouse', 'It does not reveal deletions.'],
      ]),
      mc('Why is Parquet well suited to analytics?', 'It is columnar, typed and compressed, so queries read only the columns they need', 'Column storage reduces data scanned.', [
        ['It stores each row as a text line for easy editing', 'That describes row formats such as CSV.'],
        ['It is optimised for updating single rows', 'Columnar files suit scans, not row updates.'],
        ['It needs no schema', 'Parquet files carry a schema.'],
      ]),
      mc('What is the "small files problem"?', 'Too many tiny files slow reads and raise cost', 'Engines pay overhead per file.', [
        ['Files are too small to contain a header', 'The issue is the number of files.'],
        ['Small files cannot be compressed', 'They can, but they cause overhead.'],
        ['Small files are always deleted', 'They are not deleted automatically.'],
      ]),
      tf('A data lake without a catalogue and clear ownership can become a data swamp.', true, 'Users cannot find or trust data that nobody describes or owns.', 'Governance keeps a lake usable.'),
      tf('Partitioning by user id is a good default for a table with millions of users.', false, 'This is not correct as stated.', 'High-cardinality partitions create huge numbers of tiny partitions; partition by a column such as date instead.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, plan how to load a 500-million-row orders table from an application database into the analytics platform every hour. Choose a load pattern, say how you avoid duplicates, how you handle deletes and which file format and partitioning you use.',
        scenario: 'A full copy now takes six hours, and the business wants data within an hour.',
        starter: 'I would replace the full copy with an incremental load. ',
        minWords: 70,
        checklist: ['Chooses incremental load or CDC', 'Avoids duplicates with an upsert or idempotent load', 'Handles deletes', 'Names a format and a partition column'],
        modelAnswer: 'I would replace the full copy with an incremental load, or with change data capture if the team can read the database log. The job reads rows changed since the stored watermark, with a small overlap window for late updates, and writes them with an upsert on the order id so a rerun never creates duplicates. Deletes would be captured by CDC or by a soft-delete flag in the source. I would store the landed data as Parquet, partitioned by order date, and compact small files regularly. The watermark moves only after a successful load, so a failed run can simply be retried.',
        rubric: { criteria: [
          crit('pat', 'Load pattern', 'Chooses incremental or CDC.', 25, [
            K.any('pat', ['incremental', 'cdc', 'change data capture', 'watermark'], 'You chose an incremental pattern.', 'Choose incremental load or CDC.'),
          ]),
          crit('dup', 'Duplicates', 'Avoids duplicates.', 20, [
            K.any('dup', ['upsert', 'idempotent', 'duplicate', 'merge', 'on conflict'], 'You avoided duplicates.', 'Mention an upsert or idempotent load.'),
          ]),
          crit('del', 'Deletes', 'Handles deletes.', 15, [
            K.any('del', ['delete', 'soft-delete', 'soft delete', 'cdc'], 'You handled deletes.', 'Say how deletes are captured.'),
          ]),
          crit('fmt', 'Format and partition', 'Names format and partitioning.', 20, [
            K.any('fmt', ['parquet', 'avro', 'partition'], 'You named the storage layout.', 'Name a file format and a partition column.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
