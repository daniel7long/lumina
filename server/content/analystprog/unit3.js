import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Use pandas 3 to select, group, clean, merge and reshape tabular data.',
  modules: {
    5: {
      summary: 'DataFrames, selection and grouping.',
      sessions: [{
        t: 'Select, filter, group and pivot',
        s: 'Work with a DataFrame and summarise it by group.',
        md: `
## What pandas gives you
A pandas **DataFrame** is a table with labelled columns and an index. A **Series** is one column. This course uses **pandas 3.0** (released January 2026), whose main changes are listed at the end of this lesson. Check the documentation for your installed version with \`pd.__version__\`.

## Build and inspect
\`\`\`python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105, 106, 107],
    "customer_id": [1, 1, 2, 3, 3, 1, 2],
    "order_date": ["2026-01-05", "2026-01-20", "2026-01-22", "2026-02-02", "2026-02-14", "2026-02-20", "2026-03-01"],
    "amount": [120, 80, 200, 50, 70, 150, 90],
    "status": ["paid", "paid", "refunded", "paid", "paid", "paid", "paid"],
})
orders["order_date"] = pd.to_datetime(orders["order_date"])

print(orders.shape)
print(orders.dtypes)
print(orders.head(3))
\`\`\`
First checks on any new table: \`shape\`, \`dtypes\`, \`head()\`, \`describe()\`, \`isna().sum()\`.

## Select and filter
\`\`\`python
paid = orders[orders["status"] == "paid"]            # boolean mask on rows
big = orders[(orders["amount"] >= 100) & (orders["status"] == "paid")]
print(len(paid), len(big))
print(orders.loc[orders["amount"] > 100, ["order_id", "amount"]])
\`\`\`
- Use \`&\`, \`|\` and \`~\` with **parentheses** around each condition (not \`and\` / \`or\`).
- \`loc\` selects by labels and conditions; \`iloc\` by integer position.

## Group and aggregate
\`\`\`python
totals = paid.groupby("customer_id")["amount"].sum().sort_values(ascending=False)
print(totals)

by_status = orders.groupby("status").agg(n=("order_id", "count"), avg_amount=("amount", "mean"))
print(by_status.round(1))
\`\`\`
Totals: customer 1 has 350, customer 3 has 120 and customer 2 has 90. By status: paid has 6 orders with an average of 93.3, and refunded has 1 with 200.

## Time grouping
\`\`\`python
monthly = paid.assign(month=paid["order_date"].dt.to_period("M").astype(str)).groupby("month")["amount"].sum()
print(monthly)
\`\`\`
The monthly totals are 200, 270 and 90.

## Pivot tables
\`\`\`python
print(orders.pivot_table(index="status", columns=orders["order_date"].dt.month,
                         values="amount", aggfunc="sum", fill_value=0))
\`\`\`

## What changed in pandas 3.0
- A **dedicated string dtype** (\`str\`) is now the default for text columns instead of NumPy \`object\`.
- **Copy-on-Write** is now the default and only mode: any subset behaves like a copy, so changing a filtered result never changes the original, and the old SettingWithCopyWarning no longer applies.
- The minimum Python version was raised to 3.11, and some deprecated features were removed. The pandas team recommends upgrading to 2.3 first and fixing warnings.
`,
        q: [
          mc('Which expression correctly selects paid orders of at least 100?', 'orders[(orders["status"] == "paid") & (orders["amount"] >= 100)]', 'Combine masks with & and wrap each condition in parentheses.', [
            ['orders[orders["status"] == "paid" and orders["amount"] >= 100]', 'The Python word and does not work on Series; use &.'],
            ['orders["status" == "paid"]', 'The comparison is placed in the wrong spot.'],
            ['orders.filter(paid, 100)', 'This is not valid pandas.'],
          ]),
          mc('What does Copy-on-Write mean for b = a[a["v"] > 1] in pandas 3?', 'Changing b does not change a', 'Any subset behaves like a copy.', [
            ['Changing b always changes a', 'That was a source of confusion in older versions; it no longer applies.'],
            ['b cannot be changed at all', 'b can be changed; the original is protected.'],
            ['pandas now raises SettingWithCopyWarning every time', 'The warning is no longer relevant under Copy-on-Write.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Cleaning and combining data.',
      sessions: [{
        t: 'Missing values, duplicates, dates and merges',
        s: 'Clean a messy table and combine two tables safely.',
        md: `
## Missing values
\`\`\`python
import pandas as pd

df = pd.DataFrame({"x": [1, None, 3], "s": ["a", None, "c"]})
print(df.dtypes)
print(df.isna().sum())
print(df["x"].fillna(df["x"].median()).tolist())
\`\`\`
- \`isna()\` finds missing values; \`dropna()\` removes them; \`fillna()\` fills them.
- In pandas 3 the missing marker in text columns is \`NaN\`, like the other default dtypes.
- **Filling is a modelling decision.** A median, zero or "unknown" each says something different. Record what you did and why. Sometimes it is better to leave values missing and report how many.

## Types
Wrong types cause silent errors: numbers stored as text sort as text ("100" comes before "20").
\`\`\`python
prices = pd.Series(["100", "20", "n/a"])
print(pd.to_numeric(prices, errors="coerce").tolist())
\`\`\`
\`errors="coerce"\` turns unparseable values into missing values (NaN) so you can count them instead of crashing.

## Duplicates
\`\`\`python
d2 = pd.DataFrame({"k": [1, 1, 2], "v": [5, 5, 6]})
print(d2.duplicated().tolist(), d2.drop_duplicates().shape)
\`\`\`
Decide what makes a row unique (the **key**) before dropping duplicates: \`drop_duplicates(subset=["k"])\`.

## Dates
\`\`\`python
dates = pd.to_datetime(pd.Series(["2026-01-05", "2026-02-14"]))
print(dates.dt.month.tolist(), (dates.iloc[1] - dates.iloc[0]).days)
\`\`\`
Parse dates once, early. State the time zone if it matters. Ambiguous strings such as 03/04/26 need an explicit \`format=\`.

## Merging tables
\`\`\`python
customers = pd.DataFrame({"customer_id": [1, 2, 3, 4], "name": ["Ana", "Ben", "Chen", "Dara"],
                          "region": ["East", "West", "East", "South"]})
orders = pd.DataFrame({"order_id": [101, 102, 103], "customer_id": [1, 1, 2]})

merged = customers.merge(orders, on="customer_id", how="left")
print(merged.groupby("name")["order_id"].count().to_dict())
\`\`\`
The counts are Ana 2, Ben 1, Chen 0 and Dara 0. This is the same lesson as SQL joins: \`how="left"\` keeps all customers, and \`count()\` on the order id counts only real orders.

### Check your merge
\`\`\`python
checked = customers.merge(orders, on="customer_id", how="left", validate="one_to_many", indicator=True)
print(checked["_merge"].value_counts().to_dict())
\`\`\`
\`validate=\` raises an error if the keys are not unique the way you expect, and \`indicator=True\` shows which rows matched. Always compare row counts before and after a merge.

## A cleaning checklist
1. Inspect shape, types and missing values.
2. Fix types and parse dates.
3. Standardise text (case, spaces).
4. Handle duplicates by a stated key.
5. Handle missing values with a documented rule.
6. Validate with simple checks (ranges, allowed values, row counts).
`,
        q: [
          mc('What does pd.to_numeric(s, errors="coerce") do with a value like "n/a"?', 'Turns it into a missing value (NaN)', 'Unparseable values become NaN so they can be counted.', [
            ['Raises an error and stops', 'That is the default behaviour with errors="raise".'],
            ['Turns it into zero', 'It becomes missing, not zero.'],
            ['Deletes the whole column', 'Only the single value becomes missing.'],
          ]),
          mc('Why use validate="one_to_many" in a merge?', 'It raises an error if the keys are not unique on the left side as expected', 'It catches unexpected row multiplication early.', [
            ['It makes the merge faster only', 'Its purpose is checking, not speed.'],
            ['It converts a left join to an inner join', 'The join type is set by how=.'],
            ['It removes missing values', 'It does not alter missing values.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Data Analysis with pandas',
    tasks: [
      mc('Which call gives the number of rows and columns of a DataFrame df?', 'df.shape', 'shape returns (rows, columns).', [
        ['df.size()', 'size is a count of all cells and is not called like a function.'],
        ['df.type', 'type is not a DataFrame attribute for this purpose.'],
        ['df.count_all', 'There is no such attribute.'],
      ]),
      mc('Which is the correct way to combine two row filters in pandas?', '(a) & (b)', 'Use & with parentheses around each condition.', [
        ['a and b', 'and does not work element by element on Series.'],
        ['a + b', 'Addition does not combine boolean conditions as intended.'],
        ['a, b', 'A comma makes a tuple, not a combined filter.'],
      ]),
      mc('Why can numbers stored as text cause errors in analysis?', 'They sort and compare as text, so "100" comes before "20"', 'Convert types before analysing.', [
        ['They are always deleted by pandas', 'pandas keeps them.'],
        ['Text cannot be stored in a DataFrame', 'It can.'],
        ['They are faster to add together', 'Text values cannot be summed like numbers.'],
      ]),
      mc('After merging customers with orders (one customer to many orders), what should you check?', 'That the row count and totals are what you expected', 'Merges can duplicate or drop rows.', [
        ['Nothing, merges are always correct', 'They can silently duplicate or drop rows.'],
        ['Only the column colours', 'DataFrames have no colours.'],
        ['That the index is a string', 'The index type is not the concern.'],
      ]),
      tf('In pandas 3, text columns are inferred as a dedicated str dtype by default.', true, 'This replaced the NumPy object dtype for strings.', 'The dedicated string dtype is the default from pandas 3.0.'),
      tf('Filling missing values with the median is always the correct choice.', false, 'This is not correct as stated.', 'Filling is a modelling decision; sometimes leaving values missing or using another rule is better, and you should document it.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, describe how you would clean and check a new orders file before analysis. Cover types, dates, missing values, duplicates and what you check after merging it with a customers table.',
        scenario: 'You receive an orders export from a shop and must report revenue by region.',
        starter: 'I would begin by inspecting the shape, types and missing values of the file. ',
        minWords: 70,
        checklist: ['Inspects shape, types and missing values', 'Converts types and parses dates', 'Handles duplicates by a key', 'Checks row counts after the merge'],
        modelAnswer: 'I would begin by inspecting the shape, types and missing values of the file. Next I would convert amounts to numbers and parse the dates, counting any values that cannot be parsed instead of hiding them. I would define the order id as the key and check for duplicate rows, decide and document how to treat missing values, and standardise text such as region names. Then I would merge with the customers table using a validated key, compare row counts before and after, look for unmatched rows, and confirm that the regional totals add up to the overall total before reporting.',
        rubric: { criteria: [
          crit('inspect', 'Inspection', 'Inspects the data first.', 20, [
            K.any('inspect', ['shape', 'dtypes', 'types', 'missing', 'describe', 'inspect'], 'You inspected the data.', 'Mention shape, types and missing values.'),
          ]),
          crit('types', 'Types and dates', 'Converts types and parses dates.', 20, [
            K.any('types', ['to_numeric', 'convert', 'parse', 'dates', 'datetime'], 'You converted types and dates.', 'Mention converting types and parsing dates.'),
          ]),
          crit('dup', 'Duplicates and missing', 'Handles duplicates and missing values.', 20, [
            K.any('dup', ['duplicate', 'key', 'missing', 'document'], 'You handled duplicates and missing values.', 'Mention duplicates by a key and a rule for missing values.'),
          ]),
          crit('merge', 'Merge check', 'Checks the merge.', 20, [
            K.any('merge', ['merge', 'row count', 'unmatched', 'validate', 'add up'], 'You checked the merge.', 'Compare row counts and check unmatched rows.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
