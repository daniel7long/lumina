import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Make analysis repeatable and tested, then communicate results clearly and responsibly.',
  modules: {
    9: {
      summary: 'Notebooks, scripts, testing and version control.',
      sessions: [{
        t: 'Analysis someone else can rerun',
        s: 'Choose notebook or script, test the logic and keep history.',
        md: `
## Reproducible means rerunnable
An analysis is **reproducible** if another person (or you in six months) can rerun it from the raw data and get the same result. That needs the data, the code, the environment and the steps, written down.

## Notebook or script?
| Use a notebook for | Use a script or package for |
| --- | --- |
| Exploration and teaching | Pipelines that run on a schedule |
| Mixing code, charts and explanation | Reusable functions and tests |
| Sharing a story with colleagues | Anything that must run top to bottom without clicking |

Notebook risks: cells run out of order leave hidden state. Before sharing, **restart the kernel and run all cells**. Move reusable logic into functions in a \`.py\` file and import it.

## Structure a project
\`\`\`text
project/
  data/raw/          # never edited by hand
  data/clean/
  src/clean.py       # cleaning functions
  notebooks/explore.ipynb
  tests/test_clean.py
  requirements.txt
  README.md
\`\`\`
**Never edit raw data by hand.** Make every change in code so it can be repeated.

## Test the logic
\`\`\`python
import pandas as pd

def paid_revenue_by_customer(orders):
    paid = orders[orders["status"] == "paid"]
    return paid.groupby("customer_id")["amount"].sum()

def test_paid_revenue_by_customer():
    orders = pd.DataFrame({
        "customer_id": [1, 1, 2],
        "amount": [120, 80, 200],
        "status": ["paid", "paid", "refunded"],
    })
    result = paid_revenue_by_customer(orders)
    assert result.to_dict() == {1: 200}

test_paid_revenue_by_customer()
print("ok")
\`\`\`
With **pytest** you save this in \`tests/\` and run \`pytest\`. Test with **tiny inputs whose answers you know**, include edge cases (empty data, missing values, duplicates), and add a test whenever you fix a bug.

## Version control
Use **Git** to keep history, compare changes and collaborate.
- Commit small, related changes with clear messages ("Exclude refunded orders from revenue").
- Do not commit **secrets** (passwords, API keys) or large raw data files; use a \`.gitignore\`.
- Use branches and pull requests so changes are reviewed.

## Record the environment
Save package versions in \`requirements.txt\` (or a lock file), the Python version, and a random seed for anything random.

## Sanity checks in code
\`\`\`python
orders = pd.DataFrame({"order_id": [101, 102], "amount": [120, 80]})   # stands in for your loaded data
assert orders["order_id"].is_unique, "duplicate order ids"
assert (orders["amount"] >= 0).all(), "negative amounts"
\`\`\`
Checks like these fail loudly when new data breaks your assumptions.
`,
        q: [
          mc('What should you do before sharing a notebook?', 'Restart the kernel and run all cells in order', 'It reveals hidden state from out-of-order runs.', [
            ['Delete all the markdown cells', 'Explanations help readers.'],
            ['Run only the last cell', 'That does not prove the notebook runs top to bottom.'],
            ['Rename the file to .py without checking', 'Renaming does not make it rerunnable.'],
          ]),
          mc('Why should raw data never be edited by hand?', 'Manual edits cannot be repeated or audited', 'Changes should be made in code.', [
            ['Because raw data is always encrypted', 'That is not generally true.'],
            ['Because Git forbids CSV files', 'Git allows them; size and privacy are other concerns.'],
            ['Because pandas cannot read edited files', 'pandas can read them.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Communicating results responsibly.',
      sessions: [{
        t: 'Say what you found, how sure you are and what to do',
        s: 'Write a clear finding with caveats and protect privacy.',
        md: `
## Lead with the answer
Busy readers want: **What did you find? How sure are you? What should we do?** Put the answer first, then the evidence.

A strong finding sentence has four parts: **measure, comparison, size, caveat.**

> Paid revenue rose 35% from January (200) to February (270), because Chen placed two new orders. March is incomplete, so it is not included in the comparison.

Compare with a weak one: "Revenue went up."

## A simple structure
1. **Question** the analysis answers.
2. **Answer** in one or two sentences.
3. **Evidence**: one or two clear charts or tables.
4. **Caveats**: data limits, assumptions, what you did with missing values or outliers.
5. **Recommendation** and next steps.

## Be honest about uncertainty
- Say how many records support a number (n = 7 orders is very small).
- Separate **what the data show** from **what you think it means**.
- Avoid causal words ("because", "caused") unless the design supports them.
- Report results that did not support your hypothesis, too.

## Misleading presentations to avoid
- Truncated axes, cherry-picked date ranges and unlabelled units.
- Showing a percentage without the count behind it.
- Hiding an exclusion that changes the story.

## Privacy and ethics
- **Collect and keep only what you need** (data minimisation).
- **Remove or mask identifiers** (names, emails, exact locations) when you can. Remember that combinations of ordinary fields can identify a person.
- **Follow your organisation’s rules and the law** that applies to your data, such as consent and retention rules, and ask the data owner if unsure.
- **Think about fairness**: could the analysis disadvantage a group, for example through biased historical data?
- **Store and share securely.** Do not email raw personal data or paste it into tools you are not approved to use.

## Review before you send
1. Did I rerun it from scratch?
2. Do the numbers in the text match the charts?
3. Would a colleague understand it without me?
4. Is anything in it confidential or personal?
`,
        q: [
          mc('Which finding sentence is the strongest?', 'Paid revenue rose 35% from January (200) to February (270); March is incomplete and excluded', 'It states the measure, comparison, size and a caveat.', [
            ['Revenue went up', 'It has no size, period or caveat.'],
            ['Things look good', 'It does not state a measurable finding.'],
            ['Revenue is probably fine', 'It is vague and unsupported.'],
          ]),
          mc('What is data minimisation?', 'Collecting and keeping only the data you need', 'Less data means less privacy risk.', [
            ['Compressing files with zip', 'That is file compression.'],
            ['Deleting all analysis code', 'It concerns data, not code.'],
            ['Using only small charts', 'It is not about chart size.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Reproducible Analysis and Communication',
    tasks: [
      mc('Which practice most improves reproducibility?', 'Recording package versions and keeping the steps in code', 'Others can recreate the environment and rerun the analysis.', [
        ['Editing the raw data by hand and saving over it', 'Manual changes cannot be repeated.'],
        ['Sharing only the final chart', 'Others cannot check how it was made.'],
        ['Running cells in random order', 'It produces hidden state.'],
      ]),
      mc('What is a good unit test for a revenue function?', 'A tiny input with a known answer, including an edge case such as a refunded order', 'Known answers make failures obvious.', [
        ['Running it on the whole production database and glancing at the result', 'The correct answer is not known.'],
        ['A test that always passes', 'It proves nothing.'],
        ['No test, because charts look fine', 'Charts can hide logic errors.'],
      ]),
      mc('Which item should NOT be committed to a Git repository?', 'An API key or password', 'Secrets in history can leak.', [
        ['A README', 'READMEs belong in the repository.'],
        ['The cleaning script', 'Code belongs in version control.'],
        ['requirements.txt', 'It records the environment.'],
      ]),
      mc('Which statement avoids overclaiming?', 'Orders from the East region were higher in this sample of 7 orders; we cannot say why', 'It reports the data and the limit.', [
        ['The East region causes higher revenue', 'The data do not show causation.'],
        ['Everyone prefers the East region', 'It generalises beyond the data.'],
        ['The result is proven forever', 'No result is proven forever.'],
      ]),
      tf('You should state caveats such as excluded data and small sample sizes.', true, 'Caveats help readers judge how much to trust the result.', 'Hidden limits mislead readers.'),
      tf('Removing names from a dataset always makes people impossible to identify.', false, 'This is not correct as stated.', 'Combinations of ordinary fields, such as age, location and dates, can still identify a person.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, write the short summary you would send a manager about this result: paid revenue was 200 in January, 270 in February and only 90 in March, but March has one order dated 1 March. Include the finding, a caveat and a recommendation.',
        scenario: 'The manager asked whether revenue is falling.',
        starter: 'Short answer: the data do not show that revenue is falling. ',
        minWords: 70,
        checklist: ['States a clear answer', 'Gives the numbers', 'Explains the partial month caveat', 'Gives a recommendation'],
        modelAnswer: 'Short answer: the data do not show that revenue is falling. Paid revenue rose from 200 in January to 270 in February, and the March figure of 90 is not comparable because March contains only one order, dated 1 March. I would not compare it with full months. The sample is also small, only seven orders in total, so the numbers are noisy. I recommend waiting until March is complete and then comparing full months, and reporting the order counts next to the revenue so the size of the sample is visible.',
        rubric: { criteria: [
          crit('ans', 'Clear answer', 'States an answer.', 20, [
            K.any('ans', ['short answer', 'do not show', 'not falling', 'no evidence', 'not enough'], 'You gave a clear answer.', 'Start with a direct answer.'),
          ]),
          crit('num', 'Numbers', 'Gives the numbers.', 20, [
            K.any('num', ['200', '270', '90'], 'You gave the numbers.', 'Include the monthly figures.'),
          ]),
          crit('cav', 'Caveat', 'Explains the partial month.', 20, [
            K.any('cav', ['incomplete', 'one order', 'partial', 'not comparable', 'only one'], 'You explained the caveat.', 'Explain that March is incomplete.'),
          ]),
          crit('rec', 'Recommendation', 'Recommends a next step.', 20, [
            K.any('rec', ['recommend', 'wait', 'next step', 'compare full months', 'suggest'], 'You gave a recommendation.', 'Recommend a next step.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
