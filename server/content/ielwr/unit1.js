import { mc, tf } from '../builder.js';

export default {
  summary: 'Learn how the IELTS Academic Writing test is built and marked, then refresh the grammar and style that every response needs.',
  modules: {
    1: {
      summary: 'Format, timing and criteria.',
      sessions: [{
        t: 'What the IELTS Academic Writing test looks like',
        s: 'Two tasks, 60 minutes and four criteria.',
        md: `
## Course note
This course is independent preparation. It is **not** made by IELTS, the British Council, IDP or Cambridge. All prompts, data and model answers are original and are **examples, not official scored samples**. It covers the **Academic** module; General Training Writing has different tasks (Task 1 is a letter). Check **ielts.org** for current details.

## The test at a glance
According to IELTS, the Academic Writing test has **two tasks in 60 minutes**, and both are required:

| | Task 1 | Task 2 |
| --- | --- | --- |
| Time | about **20 minutes** | about **40 minutes** |
| Length | at least **150 words** | at least **250 words** |
| What you do | **Describe visual information** (graph, table, chart or diagram) in your own words | **Respond to a point of view, argument or problem** |
| Weight | 1 | **Task 2 counts twice as much as Task 1** |

IELTS is now mostly delivered on computer, so you **type** your answers. In selected markets there is an option to handwrite the Writing tasks.

## The four criteria
Each task is assessed on four **equally weighted** criteria, and the task score is the average:
1. **Task achievement** (Task 1) or **Task response** (Task 2): did you do what the task asked?
2. **Coherence and cohesion:** is the writing organised, with clear paragraphs and linking?
3. **Lexical resource:** range and accuracy of vocabulary.
4. **Grammatical range and accuracy:** range and accuracy of structures.

Your Writing band (1–9, in whole or half bands) is one of four skill bands. The overall band is the **average of the four**, rounded to the nearest half band.

## Memorised answers
Writing must answer the **actual question**. Memorised paragraphs or templates that do not fit the task are **not rewarded** and can reduce your score. Learn **structures and language**, not whole answers.

## Time and length
- Do **not** write less than the minimum words: short answers can be penalised.
- Do **not** spend more than about 20 minutes on Task 1, because Task 2 carries more weight.
`,
        q: [
          mc('How is Task 2 weighted compared with Task 1?', 'Task 2 counts twice as much', 'IELTS says Task 2 contributes twice as much as Task 1.', [
            ['They count equally', 'Task 2 carries more weight.'],
            ['Task 1 counts twice as much', 'Task 2 carries more weight.'],
            ['Only Task 2 is marked', 'Both tasks are marked.'],
          ]),
          mc('Which is NOT one of the four Writing criteria?', 'Handwriting neatness', 'The four criteria do not include handwriting.', [
            ['Lexical resource', 'This is a criterion.'],
            ['Coherence and cohesion', 'This is a criterion.'],
            ['Grammatical range and accuracy', 'This is a criterion.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Grammar and academic style.',
      sessions: [{
        t: 'Clear, formal and accurate sentences',
        s: 'Style rules and the errors that cost the most marks.',
        md: `
## Academic style
- **Formal:** avoid contractions (*do not*, not *don’t*) and slang.
- **Precise:** use specific words (*increase sharply*, not *go up a lot*).
- **Objective in Task 1:** describe what the data shows; give no opinion.
- **Clear position in Task 2:** state your view and support it.

## Sentence variety
Mix **simple**, **compound** and **complex** sentences.
- Simple: *Sales rose.*
- Compound: *Sales rose in 2010, but they fell in 2015.*
- Complex: *Although sales rose in 2010, they fell in 2015.*
- Relative clause: *The group that spent the most was aged 18 to 29.*
- Passive: *The clay is crushed and mixed with water.*

## Errors that cost marks
| Error | Incorrect | Correct |
| --- | --- | --- |
| Agreement | The number of students *are* rising. | The number of students *is* rising. |
| Tense | In 2010 the figure *is* 20%. | In 2010 the figure *was* 20%. |
| Article | *The* education is important. | Education is important. |
| Plural | Many *student* | Many *students* |
| Run-on | Prices rose, wages did not. | Prices rose, **but** wages did not. |
| Preposition | an increase *of* 5% to 10% | an increase *from* 5% *to* 10% |
| Spelling | *goverment* | *government* |

## Punctuation
- A **comma** after an introductory phrase: *In 2020, the figure doubled.*
- A **comma** before *but*, *and*, *so* joining two full clauses.
- No comma between a subject and its verb.
- End every sentence with a **full stop**.

## Cohesion basics
Use linking words **accurately**, not mechanically: *however, in addition, as a result, for example, whereas.* Using the same linker in every sentence lowers the score.
`,
        q: [
          mc('Which sentence is correct?', 'The number of students is rising.', 'The subject is the number, which is singular.', [
            ['The number of students are rising.', 'The subject is the number (singular).'],
            ['The number of student is rising.', 'Students must be plural.'],
            ['The numbers of students is rising.', 'The subject and verb do not agree.'],
          ]),
          mc('Which sentence correctly joins two ideas?', 'Prices rose, but wages did not.', 'A comma and but join the two clauses.', [
            ['Prices rose, wages did not.', 'This is a run-on (comma splice).'],
            ['Prices rose but, wages did not.', 'The comma is misplaced.'],
            ['Prices rose wages but did not.', 'The word order is incorrect.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · The IELTS Academic Writing Test',
    tasks: [
      mc('What is the minimum length for Task 1?', '150 words', 'IELTS states at least 150 words.', [
        ['50 words', 'This is too short.'],
        ['250 words', 'This is the minimum for Task 2.'],
        ['400 words', 'This is not required.'],
      ]),
      mc('What is the minimum length for Task 2?', '250 words', 'IELTS states at least 250 words.', [
        ['150 words', 'This is the minimum for Task 1.'],
        ['100 words', 'This is too short.'],
        ['500 words', 'This is not required.'],
      ]),
      mc('About how much time should you spend on Task 2?', '40 minutes', 'IELTS suggests about 40 minutes.', [
        ['20 minutes', 'This is the suggested time for Task 1.'],
        ['10 minutes', 'This is too short.'],
        ['60 minutes', 'This is the whole test.'],
      ]),
      mc('Which sentence has correct tense for data from 2005?', 'In 2005, the figure was 30 per cent.', 'Past data needs past tense.', [
        ['In 2005, the figure is 30 per cent.', 'Past tense is needed.'],
        ['In 2005, the figure will be 30 per cent.', 'This is future tense.'],
        ['In 2005, the figure being 30 per cent.', 'It lacks a finite verb.'],
      ]),
      mc('Which sentence is too informal for academic writing?', 'Prices went up a lot, and it was crazy.', 'It uses vague, informal language.', [
        ['Prices rose sharply.', 'This is formal.'],
        ['Prices doubled between 2000 and 2010.', 'This is formal.'],
        ['The cost of living increased substantially.', 'This is formal.'],
      ]),
      mc('What is the danger of a memorised template that does not match the question?', 'It is not rewarded and can lower your score', 'Writing must answer the actual task.', [
        ['It always gives a higher score', 'Memorised answers are not rewarded.'],
        ['It saves marks for grammar', 'It does not help with the task.'],
        ['It is required by IELTS', 'It is not required.'],
      ]),
      tf('Both Writing tasks carry exactly the same weight in the final Writing band.', false, 'Task 2 counts twice as much as Task 1, so the statement is false.', 'Task 2 counts for more. The statement is false.'),
    ],
  },
};
