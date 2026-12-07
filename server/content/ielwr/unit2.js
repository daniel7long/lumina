import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Task 1 asks you to report data accurately and clearly. Learn to find key features, write an overview and use precise language for trends and comparisons.',
  modules: {
    3: {
      summary: 'Reading and summarizing visual data.',
      sessions: [{
        t: 'Overview, key features and accurate selection',
        s: 'A four-paragraph structure for Task 1.',
        md: `
## What Task 1 asks
You describe **visual information** (a line graph, bar chart, pie chart, table, map or process) **in your own words**, in **at least 150 words**, in about **20 minutes**. You do **not** give opinions or explanations that are not in the data.

## Structure (four paragraphs)
1. **Introduction:** paraphrase the question (one or two sentences).
2. **Overview:** the **main trends or the most important features**, with **no detailed numbers**. This is essential.
3. **Detail paragraph 1:** key figures for one group or period.
4. **Detail paragraph 2:** key figures for the other group, with comparisons.

## Original data
**Average weekly hours spent reading for pleasure, by age group (2000 and 2020)**

| Age group | 2000 | 2020 |
| --- | --- | --- |
| 18–29 | 6 | 3 |
| 30–49 | 5 | 4 |
| 50 and over | 4 | 6 |

## Model answer (about 155 words)
> The table compares the average number of hours per week that three age groups spent reading for pleasure in 2000 and 2020.
>
> Overall, reading time fell among the two younger groups but rose among people aged 50 and over, who became the keenest readers by 2020.
>
> In 2000, the youngest group read for the longest, at six hours a week, followed by the 30–49 group with five hours. People aged 50 and over read for the least time, at four hours. By 2020, the figure for 18–29-year-olds had halved to three hours, making them the group that read least. Reading among those aged 30 to 49 declined more slightly, by one hour, to four hours.
>
> In contrast, the oldest group increased their reading time by two hours, from four to six hours a week. As a result, the pattern of 2000 had reversed: the oldest group had gone from reading the least to the most.

## Why this works
- The **overview** states the **main changes** without numbers.
- Numbers are **selected and compared**, not just listed.
- Language is **precise** (*halved, declined slightly, reversed*).
- It uses **past tenses** for past years.

## Common problems
- No overview.
- Describing **every number** without selecting.
- **Opinions** (*this is sad*).
- Wrong **units** or years.
- Copying the question word for word.
`,
        q: [
          mc('Which sentence is the best overview of the reading data?', 'Reading time fell among younger people but rose among those aged 50 and over', 'It states the main trends without detailed numbers.', [
            ['The 18–29 group read six hours in 2000', 'This is a detail, not an overview.'],
            ['The table has three rows and two columns', 'It describes the layout, not the trend.'],
            ['Reading is very important for everyone', 'It is an opinion, not data.'],
          ]),
          mc('What should the overview paragraph NOT include?', 'A long list of detailed numbers', 'The overview gives the main picture, and details come later.', [
            ['The main trends', 'The overview includes the main trends.'],
            ['The biggest differences', 'The overview includes the biggest differences.'],
            ['A general comparison', 'The overview includes a general comparison.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Language for trends and comparisons.',
      sessions: [{
        t: 'Verbs, adverbs and comparison structures',
        s: 'Describe change and difference precisely.',
        md: `
## Trend vocabulary
| Direction | Verbs | Nouns |
| --- | --- | --- |
| Up | rise, increase, grow, climb | a rise, an increase, growth |
| Down | fall, decrease, decline, drop | a fall, a decrease, a decline |
| Stable | remain stable, stay constant, level off | stability |
| Peak | reach a peak, peak at | a peak |
| Lowest | reach a low, bottom out | a low |

## Degree and speed
| Adjectives and adverbs | Meaning |
| --- | --- |
| sharp(ly), dramatic(ally), significant(ly) | big, fast change |
| steady (steadily), gradual(ly) | smooth, slow change |
| slight(ly), marginal(ly) | small change |

Examples:
- *Sales rose **sharply** from 20 to 60.* (verb + adverb)
- *There was a **sharp rise** in sales.* (adjective + noun)

## Prepositions
- *an increase **of** 10%* (amount of change)
- *from 10% **to** 20%* (start and end)
- *reach a peak **of** 50* / *peak **at** 50*
- *remain stable **at** 30*
- *in 2010* / *between 2010 and 2015* / *by 2020* / *from 2010 to 2015*

## Comparison structures
- *A was **higher than** B.*
- *A was **twice as high as** B.*
- *A was **slightly lower than** B.*
- *A was **the highest** of the three.*
- *Whereas A rose, B fell.*
- *In contrast, B remained stable.*

## Tenses
| Data about | Tense |
| --- | --- |
| Past years | **Past simple** (*rose, was*); past perfect for “before a time” (*had halved by 2020*) |
| Present | **Present simple** |
| Future projections | **will / is expected to / is predicted to** |
| No time (processes) | **Present simple** |

## Approximation and accuracy
Use *approximately, around, just over, nearly, about a third* for approximate figures. Always check **units** and **years**.

### Example sentence
*Weekly reading time among people over 50 increased from 4 to 6 hours, a rise of 50 per cent.*
`,
        q: [
          mc('Which sentence uses the correct preposition?', 'The figure rose from 10% to 20%.', 'From and to mark the start and end.', [
            ['The figure rose of 10% on 20%.', 'The prepositions are wrong.'],
            ['The figure rose from 10% at 20%.', 'To is needed.'],
            ['The figure rose by 10% to 20%.', 'By gives the amount of change, not the start point.'],
          ]),
          mc('Which sentence correctly describes a doubling?', 'The figure was twice as high in 2020 as in 2000.', 'Twice as high as expresses a doubling.', [
            ['The figure was twice higher than in 2020.', 'The structure is incorrect.'],
            ['The figure was two as high.', 'The structure is incorrect.'],
            ['The figure doubled to be two.', 'The structure is unclear.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Task 1: Describing Data',
    tasks: [
      mc('Use the reading table. Which age group read the most in 2020?', '50 and over', 'The 50 and over group read six hours.', [
        ['18–29', 'This group read three hours.'],
        ['30–49', 'This group read four hours.'],
        ['All the same', 'The groups differed.'],
      ]),
      mc('Use the reading table. By how much did the 18–29 group’s reading time change from 2000 to 2020?', 'It fell by three hours (halved)', 'It fell from six to three hours.', [
        ['It rose by three hours', 'It fell.'],
        ['It fell by one hour', 'This was the change for 30–49.'],
        ['It stayed the same', 'It changed.'],
      ]),
      mc('Which verb best describes a very small change?', 'edge up', 'It suggests a slight increase.', [
        ['soar', 'It describes a large, fast rise.'],
        ['plummet', 'It describes a large, fast fall.'],
        ['skyrocket', 'It describes a large, fast rise.'],
      ]),
      mc('Which sentence is an opinion that should NOT appear in Task 1?', 'This decline is a terrible sign for society.', 'Task 1 describes the data and does not give opinions.', [
        ['The figure fell by 50 per cent.', 'It is a data statement.'],
        ['The 30–49 group read four hours in 2020.', 'It is a data statement.'],
        ['The oldest group read the most in 2020.', 'It is a data statement.'],
      ]),
      mc('Which tense is correct for data about 2010?', 'Past simple', 'The data refers to a finished past time.', [
        ['Future simple', 'The data is about the past.'],
        ['Present continuous', 'The data is about the past.'],
        ['Present perfect with yesterday', 'This does not fit.'],
      ]),
      mc('Which linking phrase shows contrast?', 'In contrast', 'It shows opposite trends.', [
        ['As a result', 'It shows a consequence.'],
        ['For example', 'It gives an example.'],
        ['In addition', 'It adds information.'],
      ]),
      wr({
        points: 20,
        prompt: 'Look at this original table. Write a Task 1 response of about 150–190 words. Include an introduction, an overview and detail paragraphs.\n\nPercentage of households with a pet, by type (2005 and 2020): Dog: 2005 = 24, 2020 = 31. Cat: 2005 = 20, 2020 = 18. Fish: 2005 = 12, 2020 = 7.',
        scenario: 'Summarize the information by selecting and reporting the main features and making comparisons.',
        starter: 'The table compares ',
        minWords: 120,
        checklist: ['Introduction paraphrasing the question', 'An overview with main trends', 'Key figures with correct years and units', 'At least one comparison', 'Past tenses'],
        modelAnswer: 'The table compares the percentage of households that owned a dog, a cat or fish in 2005 and 2020.\n\nOverall, dog ownership was the only type to rise, while cat and fish ownership both fell. Dogs also became the most popular pet by 2020.\n\nIn 2005, dogs were kept by 24 per cent of households, slightly more than cats at 20 per cent, and fish were the least common at 12 per cent. By 2020, the figure for dogs had increased to 31 per cent, a rise of seven percentage points.\n\nIn contrast, cat ownership declined slightly, by two points, to 18 per cent, whereas fish ownership fell from 12 to 7 per cent, almost halving. As a result, dogs were owned by more than four times as many households as fish in 2020.',
        rubric: { criteria: [
          crit('overview', 'Overview', 'Gives the main trends.', 30, [
            K.any('overall', ['overall', 'in general', 'generally'], 'You included an overview.', 'Include an overview paragraph starting with Overall.'),
            K.any('trend', ['rise', 'rose', 'increase', 'fall', 'fell', 'decline', 'decrease', 'drop', 'only'], 'You described trends.', 'Describe the main trends: dogs rose, cats and fish fell.'),
          ]),
          crit('data', 'Accurate data', 'Uses key figures.', 30, [
            K.any('dog', ['dog', 'dogs'], 'You referred to dogs.', 'Report the figures for dogs.'),
            K.any('numbers', ['24', '31', '20', '18', '12', '7'], 'You used figures from the table.', 'Include key figures such as 24, 31 or 7.'),
          ]),
          crit('language', 'Comparison language', 'Compares and uses precise language.', 25, [
            K.any('compare', ['whereas', 'in contrast', 'while', 'than', 'compared', 'slightly', 'twice', 'halv'], 'You used comparison language.', 'Use comparison language such as whereas, in contrast or than.'),
          ]),
          crit('length', 'Length', 'Writes at least 120 words.', 15, [
            K.words('len', 120, 'Your response has enough development.', 'Add more detail to reach about 150 words.'),
          ]),
        ] },
      }),
    ],
  },
};
