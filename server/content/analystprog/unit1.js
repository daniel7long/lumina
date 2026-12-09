import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Learn the Python an analyst needs every day: values, collections, control flow, functions, files and a clean working environment.',
  modules: {
    1: {
      summary: 'Python basics for data work.',
      sessions: [{
        t: 'Values, collections and control flow',
        s: 'Use core types, lists, dictionaries, f-strings, conditions and loops.',
        md: `
## Why Python for analysis?
Python is readable, free and has a huge ecosystem for data (pandas, matplotlib, NumPy). A little core Python goes a long way before you reach for libraries.

*All code in this course was run with Python 3 and pandas 3.0 in the authoring environment. Check the documentation for your versions.*

## Core types
\`\`\`python
revenue = 1250.50        # float
orders = 42              # int
region = "East"          # str
is_paid = True           # bool
missing = None           # the absence of a value

print(type(revenue).__name__, type(orders).__name__, type(region).__name__)
print(revenue / orders)          # true division
print(orders // 5, orders % 5)   # floor division and remainder
\`\`\`

## Lists and dictionaries
A **list** is an ordered collection. A **dictionary** maps keys to values, much like a row of named fields.
\`\`\`python
amounts = [120, 80, 150, 90]
print(amounts[0], amounts[-1], amounts[1:3])   # index, last item, slice
amounts.append(60)
print(len(amounts), sum(amounts), max(amounts))

order = {"id": 101, "customer": "Ana", "amount": 120}
print(order["customer"])
print(order.get("status", "unknown"))          # a default for a missing key
\`\`\`
Slices include the start index and exclude the end index, so \`amounts[1:3]\` returns two items.

## f-strings
\`\`\`python
name, total = "Ana", 350.0
print(f"{name} spent {total:.2f} in total")
\`\`\`

## Conditions and loops
\`\`\`python
for a in amounts:
    if a >= 100:
        label = "large"
    elif a >= 70:
        label = "medium"
    else:
        label = "small"
    print(a, label)
\`\`\`

## List comprehensions
\`\`\`python
paid_amounts = [a for a in amounts if a >= 80]
doubled = [a * 2 for a in amounts]
print(paid_amounts, doubled)
\`\`\`
Use a comprehension when it stays short and clear. A normal loop is fine for anything longer.

## Common traps
- \`=\` assigns; \`==\` compares.
- Indentation is part of the syntax.
- Lists are **mutable**: changing a list through one name changes it everywhere it is referenced.
- Integer division \`//\` and true division \`/\` differ.
`,
        q: [
          mc('What does amounts[1:3] return for amounts = [120, 80, 150, 90]?', '[80, 150]', 'A slice starts at index 1 and stops before index 3.', [
            ['[80, 150, 90]', 'The end index 3 is excluded, so 90 is not included.'],
            ['[120, 80, 150]', 'That is amounts[0:3].'],
            ['[150]', 'That would be amounts[2:3].'],
          ]),
          mc('Which expression returns a default when a key may be missing from a dictionary?', 'order.get("status", "unknown")', 'get returns the default instead of raising an error.', [
            ['order["status"]', 'This raises a KeyError if the key is missing.'],
            ['order.status', 'Dictionary keys are not attributes.'],
            ['order(status)', 'Dictionaries are not called like functions.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Functions, files and environments.',
      sessions: [{
        t: 'Reusable functions, files and a clean environment',
        s: 'Write small tested functions, read files, handle errors and isolate packages.',
        md: `
## Functions
A function packages a step so you can reuse and test it.
\`\`\`python
def revenue_band(amount):
    """Return 'high', 'mid' or 'low' for an order amount."""
    if amount >= 150:
        return "high"
    if amount >= 80:
        return "mid"
    return "low"

print(revenue_band(200), revenue_band(90), revenue_band(10))
\`\`\`
Good functions are **small**, have a **clear name and docstring**, and **return** a value instead of printing it, so you can test them.

## A quick test
\`\`\`python
assert revenue_band(150) == "high"
assert revenue_band(79.99) == "low"
print("tests passed")
\`\`\`
\`assert\` stops the program with an error if the condition is false. Test the **edges** (150 and 79.99 here), where bugs hide.

## Files
\`\`\`python
import csv
from pathlib import Path

path = Path("orders_demo.csv")
path.write_text("order_id,amount\\n101,120\\n102,80\\n", encoding="utf-8")

with open(path, newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
print(rows)
print(sum(float(r["amount"]) for r in rows))
\`\`\`
- Use \`with\` so the file is closed even if an error occurs.
- State the **encoding** (UTF-8 is a safe default).
- Everything read from a CSV with \`csv\` is a **string**; convert it.

## Handling errors
\`\`\`python
def to_number(text):
    try:
        return float(text)
    except ValueError:
        return None

print(to_number("12.5"), to_number("n/a"))
\`\`\`
Catch **specific** exceptions. A bare \`except:\` hides real bugs.

## Environments
Packages differ between projects. A **virtual environment** keeps each project’s packages separate.
\`\`\`bash
python -m venv .venv
source .venv/bin/activate          # Windows PowerShell: .venv\\Scripts\\Activate.ps1
pip install pandas matplotlib
pip freeze > requirements.txt      # record versions so others can recreate it
\`\`\`
Record your versions. "It worked on my machine" is the most common reproducibility failure.
`,
        q: [
          mc('Why should a function return a value instead of only printing it?', 'A returned value can be tested and reused', 'Printing hides the result from other code and from tests.', [
            ['Because print is not allowed in functions', 'print is allowed; it is just less reusable.'],
            ['Because return makes code run faster', 'Speed is not the reason.'],
            ['Because Python requires every function to return a string', 'Functions can return any type.'],
          ]),
          mc('What is a virtual environment for?', 'Keeping each project’s package versions separate', 'It prevents version conflicts between projects.', [
            ['Making Python code run on a GPU', 'It does not change hardware use.'],
            ['Encrypting source files', 'It does not encrypt anything.'],
            ['Replacing version control', 'It does not track code changes.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · Python Foundations for Analysts',
    tasks: [
      mc('What does 17 // 5 evaluate to in Python?', '3', '// is floor division, so 17 divided by 5 is 3.4, floored to 3.', [
        ['3.4', 'That is the result of 17 / 5.'],
        ['2', '17 % 5 is 2, the remainder.'],
        ['4', 'Floor division rounds down, not to the nearest integer.'],
      ]),
      mc('Which loop variable test prints "large" only for amounts of 100 or more?', 'if a >= 100:', '>= means greater than or equal to.', [
        ['if a = 100:', 'A single = is assignment and is a syntax error in a condition.'],
        ['if a > 100:', 'This excludes exactly 100.'],
        ['if a <= 100:', 'This selects amounts of 100 or less.'],
      ]),
      mc('Why use with open(...) when reading a file?', 'The file is closed automatically, even after an error', 'The context manager handles cleanup.', [
        ['It makes the file read-only forever', 'It does not change file permissions.'],
        ['It converts all values to numbers', 'Values stay strings unless you convert them.'],
        ['It downloads the file from the internet', 'It opens a local file.'],
      ]),
      mc('Which is the better way to handle a bad number string?', 'try float(text) and catch ValueError', 'Catching the specific error avoids hiding other bugs.', [
        ['Use a bare except: and ignore everything', 'A bare except hides real bugs.'],
        ['Never convert text to numbers', 'Analysis needs numbers.'],
        ['Delete the file', 'That destroys data unnecessarily.'],
      ]),
      tf('Values read with the csv module arrive as strings.', true, 'You must convert them, for example with float().', 'The csv module does not guess types; every field is a string.'),
      tf('A list in Python is immutable.', false, 'This is not correct as stated.', 'Lists are mutable; tuples are immutable.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, describe how you would write and check a small function revenue_band(amount) that returns "high", "mid" or "low". Include the thresholds, how you handle a bad input and which edge values you test.',
        scenario: 'A teammate will reuse your function on a column of order amounts.',
        starter: 'I would write revenue_band as a small function with a docstring. ',
        minWords: 70,
        checklist: ['States thresholds', 'Returns a value', 'Mentions edge values', 'Handles bad input'],
        modelAnswer: 'I would write revenue_band as a small function with a docstring. It returns "high" for amounts of 150 or more, "mid" for 80 up to 150 and "low" otherwise, and it returns the label instead of printing it so others can reuse it. For bad input such as text or a missing value, I would catch the specific error or check the type and return None, so one bad row does not stop the whole analysis. I would test the edge values 150, 149.99, 80 and 79.99 with assert statements, plus a missing value, and rerun the tests whenever I change the thresholds.',
        rubric: { criteria: [
          crit('thr', 'Thresholds', 'States the thresholds.', 20, [
            K.any('thr', ['150', '80', 'threshold'], 'You stated the thresholds.', 'State the threshold values.'),
          ]),
          crit('ret', 'Return and reuse', 'Returns a value.', 20, [
            K.any('ret', ['return', 'returns', 'reuse'], 'You said the function returns a value.', 'Say that it returns a label.'),
          ]),
          crit('edge', 'Edge tests', 'Tests edge values.', 25, [
            K.any('edge', ['edge', 'assert', '149.99', '79.99', 'boundary', 'test'], 'You described edge tests.', 'Name edge values and tests.'),
          ]),
          crit('bad', 'Bad input', 'Handles bad input.', 15, [
            K.any('bad', ['bad input', 'missing', 'none', 'try', 'except', 'valueerror'], 'You handled bad input.', 'Say how you treat bad or missing input.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
