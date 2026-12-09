import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Write SQL to filter, aggregate and join tables, and use CTEs and window functions for analysis.',
  modules: {
    3: {
      summary: 'Selecting, filtering and aggregating.',
      sessions: [{
        t: 'SELECT, WHERE, GROUP BY and HAVING',
        s: 'Ask questions of one table and summarise the answers.',
        md: `
## The example tables
Examples use two small invented tables. They ran in SQLite; other databases (PostgreSQL, MySQL, SQL Server, BigQuery) differ in some functions, so check your database’s documentation.

**customers**
| customer_id | name | region |
| --- | --- | --- |
| 1 | Ana | East |
| 2 | Ben | West |
| 3 | Chen | East |
| 4 | Dara | South |

**orders**
| order_id | customer_id | order_date | amount | status |
| --- | --- | --- | --- | --- |
| 101 | 1 | 2026-01-05 | 120 | paid |
| 102 | 1 | 2026-01-20 | 80 | paid |
| 103 | 2 | 2026-01-22 | 200 | refunded |
| 104 | 3 | 2026-02-02 | 50 | paid |
| 105 | 3 | 2026-02-14 | 70 | paid |
| 106 | 1 | 2026-02-20 | 150 | paid |
| 107 | 2 | 2026-03-01 | 90 | paid |

## Select and filter
\`\`\`sql
SELECT order_id, amount
FROM orders
WHERE status = 'paid' AND amount >= 100
ORDER BY amount DESC
LIMIT 5;
\`\`\`
- \`SELECT\` chooses columns, \`FROM\` the table, \`WHERE\` filters **rows**, \`ORDER BY\` sorts, \`LIMIT\` restricts the count.
- Text values use single quotes.

## Aggregating
\`\`\`sql
SELECT customer_id, SUM(amount) AS total
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING SUM(amount) > 100
ORDER BY total DESC;
\`\`\`
Result: customer 1 with 350 and customer 3 with 120.

- \`GROUP BY\` makes one row per group. Every selected column must be grouped or aggregated.
- **WHERE filters rows before grouping; HAVING filters groups after aggregation.**
- Common aggregates: \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`.

## Logical order of execution
Although you write SELECT first, the database conceptually runs: **FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT**. This explains why you cannot use a SELECT alias in WHERE in most databases.

## NULL
NULL means "unknown", not zero or empty text.
\`\`\`sql
SELECT COUNT(*) AS all_rows, COUNT(amount) AS non_null_amounts FROM orders;
\`\`\`
- \`COUNT(*)\` counts rows; \`COUNT(column)\` counts non-NULL values.
- Test with \`IS NULL\`, never \`= NULL\`.
- Aggregates such as SUM and AVG ignore NULLs.

## Readability
Capitalise keywords, one clause per line, meaningful aliases, and comments for the non-obvious.
`,
        q: [
          mc('Which clause filters groups after aggregation?', 'HAVING', 'HAVING applies conditions to aggregated groups.', [
            ['WHERE', 'WHERE filters rows before grouping.'],
            ['ORDER BY', 'ORDER BY sorts the result.'],
            ['LIMIT', 'LIMIT restricts how many rows are returned.'],
          ]),
          mc('What is the difference between COUNT(*) and COUNT(amount)?', 'COUNT(*) counts all rows; COUNT(amount) counts only rows where amount is not NULL', 'NULL values are skipped by COUNT(column).', [
            ['They are always identical', 'They differ whenever the column has NULLs.'],
            ['COUNT(amount) adds the amounts together', 'That is SUM(amount).'],
            ['COUNT(*) only counts NULL rows', 'It counts all rows.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Joins, CTEs and window functions.',
      sessions: [{
        t: 'Combine tables and rank within groups',
        s: 'Use joins safely, name steps with CTEs and rank with window functions.',
        md: `
## Joins
A join combines rows from two tables on a matching condition.
\`\`\`sql
SELECT c.name, COUNT(o.order_id) AS n_orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.name
ORDER BY c.name;
\`\`\`
Result: Ana 3, Ben 2, Chen 2, Dara 0.

| Join | Keeps |
| --- | --- |
| INNER JOIN | Only rows with a match in both tables |
| LEFT JOIN | All rows from the left table, with NULLs where there is no match |
| FULL OUTER JOIN | All rows from both tables (not available in every database) |

With an INNER JOIN, Dara (no orders) would **disappear** from the result. Choose the join by asking: *which rows must survive?*

### Two classic join mistakes
1. **Counting the wrong thing.** After a LEFT JOIN, \`COUNT(*)\` gives Dara a count of 1 (her single null-extended row). Use \`COUNT(o.order_id)\` to count real orders.
2. **Duplicated rows.** Joining on a column that is not unique multiplies rows, which inflates sums. Check the **grain** (what one row means) of each table before joining.

## Finding rows without a match
\`\`\`sql
SELECT name FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);
\`\`\`
This returns Dara. Be careful with \`NOT IN\`: if the subquery returns any NULL, \`NOT IN\` can return no rows at all.

## CTEs
A **common table expression** names an intermediate step.
\`\`\`sql
WITH paid AS (
  SELECT * FROM orders WHERE status = 'paid'
)
SELECT substr(order_date, 1, 7) AS month, SUM(amount) AS revenue
FROM paid
GROUP BY month
ORDER BY month;
\`\`\`
Result: 2026-01 is 200, 2026-02 is 270, 2026-03 is 90. (SQLite’s \`substr\` is used here to take the year and month; other databases offer \`date_trunc\` or \`DATE_FORMAT\`.)

## Window functions
A window function calculates across related rows **without collapsing them**.
\`\`\`sql
SELECT c.region, c.name, SUM(o.amount) AS total,
       RANK() OVER (PARTITION BY c.region ORDER BY SUM(o.amount) DESC) AS rnk
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.region, c.name
ORDER BY c.region, rnk;
\`\`\`
Result: in East, Ana (350) is rank 1 and Chen (120) rank 2; in West, Ben (90) is rank 1.

A **running total**:
\`\`\`sql
SELECT order_id, order_date, amount,
       SUM(amount) OVER (ORDER BY order_date, order_id) AS running_total
FROM orders
WHERE status = 'paid'
ORDER BY order_date, order_id;
\`\`\`
The running totals are 120, 200, 250, 320, 470 and 560.

- \`PARTITION BY\` restarts the calculation for each group.
- \`ORDER BY\` inside \`OVER\` sets the order within the window.
`,
        q: [
          mc('Why does an INNER JOIN between customers and orders drop Dara?', 'Dara has no matching order, and an inner join keeps only matches', 'Use a LEFT JOIN to keep all customers.', [
            ['Because her name is the shortest', 'Name length is irrelevant.'],
            ['Because INNER JOIN removes the last row', 'It removes rows without matches, not the last row.'],
            ['Because Dara is in the South region', 'Region does not affect the join.'],
          ]),
          mc('After a LEFT JOIN, which expression counts real orders per customer?', 'COUNT(o.order_id)', 'It ignores the NULLs created for customers with no orders.', [
            ['COUNT(*)', 'It counts the null-extended row as 1.'],
            ['SUM(o.customer_id)', 'This adds ids, which is meaningless.'],
            ['COUNT(c.customer_id) only', 'It counts customer rows, not orders.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · SQL for Analysis',
    tasks: [
      mc('Which statement filters rows before they are grouped?', 'WHERE', 'WHERE runs before GROUP BY.', [
        ['HAVING', 'HAVING runs after grouping.'],
        ['ORDER BY', 'It only sorts.'],
        ['DISTINCT', 'It removes duplicate result rows.'],
      ]),
      mc('Which condition correctly finds rows with a missing amount?', 'WHERE amount IS NULL', 'NULL is tested with IS NULL.', [
        ['WHERE amount = NULL', 'Comparing to NULL with = never evaluates to true.'],
        ['WHERE amount = 0', 'Zero is a value, not a missing one.'],
        ['WHERE amount = \'\'', 'An empty string is not NULL.'],
      ]),
      mc('What does PARTITION BY do inside a window function?', 'Restarts the calculation for each group', 'Each partition is a separate window.', [
        ['Splits the table into files on disk', 'It does not change storage.'],
        ['Removes duplicate rows', 'DISTINCT does that.'],
        ['Sorts the final result only', 'ORDER BY inside OVER sorts within the window.'],
      ]),
      mc('You join customers to a table with several rows per customer and then SUM a customer-level column. What goes wrong?', 'The value is repeated for each matching row, so the sum is inflated', 'A one-to-many join multiplies the customer row.', [
        ['Nothing, SQL removes duplicates automatically', 'SQL keeps the multiplied rows.'],
        ['The query fails with a syntax error', 'The query runs but gives a wrong result.'],
        ['The sum becomes NULL', 'The sum is a number, but too large.'],
      ]),
      tf('WHERE can filter on the result of SUM() directly.', false, 'This is not correct as stated.', 'WHERE runs before aggregation; filter aggregated values with HAVING.'),
      tf('A LEFT JOIN keeps every row of the left table.', true, 'Unmatched rows get NULLs for the right table’s columns.', 'That is exactly what a LEFT JOIN guarantees.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, explain how you would find the monthly revenue of paid orders and the top customer in each region from the orders and customers tables. Name the SQL features you use and the checks you make before trusting the result.',
        scenario: 'A manager wants a monthly revenue table and a regional leaderboard for a meeting.',
        starter: 'I would start with a CTE that keeps only paid orders. ',
        minWords: 70,
        checklist: ['Filters to paid orders', 'Groups by month', 'Uses a join and a window function or ranking', 'Names checks such as grain, NULLs and a total check'],
        modelAnswer: 'I would start with a CTE that keeps only paid orders. For monthly revenue I would group that CTE by month and sum the amount. For the regional leaderboard I would join the paid orders to customers, group by region and customer, and use RANK over a partition by region ordered by total descending, then keep rank 1. Before trusting the result I would check the grain of each table, make sure the join does not duplicate rows, look for NULL amounts or dates, and confirm that the monthly totals add up to the overall paid total.',
        rubric: { criteria: [
          crit('paid', 'Filter', 'Filters to paid orders.', 15, [
            K.any('paid', ['paid', 'status', 'where', 'cte'], 'You filtered to paid orders.', 'Say you filter to paid orders.'),
          ]),
          crit('month', 'Grouping', 'Groups by month.', 20, [
            K.any('month', ['month', 'group by', 'sum'], 'You grouped by month.', 'Group by month and sum.'),
          ]),
          crit('rank', 'Ranking and join', 'Uses a join and ranking.', 25, [
            K.any('join', ['join'], 'You used a join.', 'Mention the join to customers.'),
            K.any('rank', ['rank', 'row_number', 'window', 'partition'], 'You used ranking.', 'Mention RANK or a window function.'),
          ]),
          crit('check', 'Checks', 'Names checks.', 20, [
            K.any('check', ['grain', 'null', 'duplicate', 'add up', 'total', 'check'], 'You named checks.', 'Name checks such as grain, NULLs or totals.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
