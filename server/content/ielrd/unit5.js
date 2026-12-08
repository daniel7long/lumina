import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Finish with multiple choice, then bring everything together with a timing plan, review habits and a weekly practice routine.',
  modules: {
    9: {
      summary: 'Multiple choice questions.',
      sessions: [{
        t: 'Choosing the best answer',
        s: 'Eliminate distractors and handle multi-answer questions.',
        md: `
## The task
In **multiple choice**, you choose the best answer (A–D) or, in some tasks, **two or more** answers from a longer list (for example, **choose TWO letters**).

## Original passage
> Coffee cultivation began in the highlands of Ethiopia, but it was in Yemen that the drink first became popular. By the sixteenth century, coffee houses had appeared in the cities of the Ottoman Empire, where people gathered to talk, play chess and hear news. Authorities sometimes regarded the coffee houses with suspicion because they were places where political ideas were discussed.

**Question:** Why did authorities sometimes distrust coffee houses?
- **A** They were expensive to run.
- **B** They encouraged political discussion. ✔
- **C** They sold a harmful drink.
- **D** They competed with markets.

## Method
1. Read the **question stem** carefully. Underline keywords.
2. Find the **relevant part of the text** (answers are usually in order).
3. **Read the options** and compare each with the text.
4. **Eliminate** options that are **not mentioned, contradicted, too extreme or true but irrelevant**.
5. Choose the option that **paraphrases** the text.

## Typical distractors
- **Word match:** the option repeats words from the text but changes the meaning.
- **True but not an answer:** it is in the text but does not answer **this** question.
- **Too extreme:** *always, never, all, completely.*
- **Reversed meaning.**
- **Outside knowledge.**

## Choose TWO or THREE answers
If the instruction says **choose TWO letters**, give exactly two. Do not give more. Each correct letter earns a mark depending on the task, so check each option carefully against the text.

## Questions about the whole text
Some multiple-choice questions ask about the **writer’s purpose** or the **main idea** of a section. Skim the section and ask: why did the writer write this?
`,
        q: [
          mc('In the coffee passage, why did authorities sometimes distrust coffee houses?', 'Political ideas were discussed there', 'The text links suspicion to political discussion.', [
            ['They sold a harmful drink', 'The text does not say the drink was harmful.'],
            ['They were expensive to run', 'Cost is not mentioned.'],
            ['They competed with markets', 'Markets are not mentioned.'],
          ]),
          mc('Which kind of option is a typical distractor in multiple choice?', 'An option that repeats words from the text but changes the meaning', 'Word-match traps look correct but alter the meaning.', [
            ['An option that paraphrases the text accurately', 'This is typically correct.'],
            ['An option that answers the question', 'This is typically correct.'],
            ['An option supported by a specific sentence', 'This is typically correct.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Timing, review and practice plan.',
      sessions: [{
        t: 'Managing 60 minutes and building skill',
        s: 'A timing plan, error log and weekly routine.',
        md: `
## Timing plan (60 minutes, 40 questions)
| Section | Target time | Notes |
| --- | --- | --- |
| Section 1 | about 17–18 min | Usually the easiest text |
| Section 2 | about 20 min | Longer, more matching |
| Section 3 | about 22–23 min | Usually the hardest, often with detailed argument |
| Spare | 1–2 min | Check spelling and blank answers |

On computer there is **no extra transfer time**, so answer as you go.

## Question order strategy
- Start with the question types you find **easier** (for example completion), and leave harder **matching headings** until later if time is short.
- Matching headings is often done **before** the detailed questions, because it helps you understand the text.

## Error log
Keep a table:
| Question type | What I chose | Correct answer | Why I was wrong |
| --- | --- | --- | --- |
| T/F/NG | False | Not Given | I used my own knowledge |

After every practice test, **review each mistake** and name the cause: *vocabulary, paraphrase, time, careless, trap.*

## Weekly routine
| Day | Practice | Time |
| --- | --- | --- |
| 1 | One section (timed 20 minutes) | 30 min |
| 2 | Review the error log and vocabulary | 20 min |
| 3 | One question type only (for example, T/F/NG) | 30 min |
| 4 | One section (timed) | 30 min |
| 5 | Read an article (science, history or social science) and write a 3-sentence summary | 25 min |

## Build vocabulary
Read widely: magazines, science news and encyclopedia articles. Record **synonym groups** (for example *rise, increase, grow, climb*).

## Test day
- Practice on a **computer screen** with a split view.
- Use only the official IELTS information at **ielts.org** for current rules.
- Check every answer for **spelling** and **word limit**.
`,
        q: [
          mc('Which Reading section is usually the most difficult?', 'Section 3', 'The texts usually get harder, and Section 3 often contains detailed argument.', [
            ['Section 1', 'Section 1 is usually the easiest.'],
            ['Section 2', 'Section 2 is usually in the middle.'],
            ['All are the same', 'Difficulty usually increases.'],
          ]),
          mc('What is the purpose of an error log?', 'To find the causes of mistakes and avoid repeating them', 'It reveals patterns in your errors.', [
            ['To record your scores only', 'It should record causes, not only scores.'],
            ['To copy answers from the key', 'It is for analysis, not copying.'],
            ['To replace practice', 'It supports practice.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Multiple Choice and Test Strategy',
    tasks: [
      mc('Use the coffee passage. Where did coffee first become a popular drink?', 'Yemen', 'The text says it was in Yemen that the drink first became popular.', [
        ['Ethiopia', 'Ethiopia is where cultivation began.'],
        ['The Ottoman Empire', 'Coffee houses later appeared there.'],
        ['Europe', 'Europe is not mentioned.'],
      ]),
      mc('Use the coffee passage. What did people do in coffee houses?', 'Talk, play chess and hear news', 'The text lists these activities.', [
        ['Only drink coffee', 'The text lists other activities.'],
        ['Study medicine', 'This is not mentioned.'],
        ['Trade in spices', 'This is not mentioned.'],
      ]),
      mc('An instruction says “Choose TWO letters.” How many letters should you give?', 'Exactly two', 'Follow the instruction exactly.', [
        ['One', 'You are asked for two.'],
        ['Three', 'More than the number asked may make the answer wrong.'],
        ['As many as you like', 'The instruction says two.'],
      ]),
      mc('Which kind of option is a “true but irrelevant” distractor?', 'A statement that appears in the text but does not answer the question', 'It is accurate but does not answer this question.', [
        ['A statement that contradicts the text', 'This is a different type of distractor.'],
        ['A statement from outside knowledge', 'This is a different type of distractor.'],
        ['A random word', 'This is not a realistic option.'],
      ]),
      mc('Which is the best use of the final minute in the Reading test?', 'Check spelling and fill blank answers with a guess', 'There is no penalty for wrong answers.', [
        ['Start a new section', 'There is no time.'],
        ['Delete answers you are unsure of', 'A blank earns no mark.'],
        ['Stop and wait', 'You can still gain marks.'],
      ]),
      mc('Why is it useful to do matching headings early?', 'It helps you understand the structure of the text', 'Headings reflect paragraph main ideas.', [
        ['It always gives the answers to other questions', 'It helps but does not give all answers.'],
        ['It is always the easiest type', 'Difficulty varies.'],
        ['It does not require reading', 'You still need to read paragraphs.'],
      ]),
      wr({
        points: 15,
        prompt: 'Write a study plan (about 90–130 words) for the week before your IELTS Reading test. Name at least three question types, say what you will practice for each, and explain how you will review your mistakes.',
        scenario: 'You have one week before the IELTS Academic test and want to improve your Reading score.',
        starter: 'This week I will focus on ',
        minWords: 80,
        checklist: ['Name at least three question types', 'Give a specific practice activity for each', 'Describe an error log or review method', 'Mention timing'],
        modelAnswer: 'This week I will focus on three question types: True/False/Not Given, matching headings and sentence completion. For True/False/Not Given, I will practise ten statements a day and write which words in the text prove each answer, so I stop using my own knowledge. For matching headings, I will summarise each paragraph in five words before reading the headings. For sentence completion, I will check the word limit and spelling every time. I will also do one full timed section on Wednesday and Saturday, keeping to twenty minutes. After every practice, I will update my error log with the cause of each mistake, such as paraphrase, vocabulary or time, and review it on Sunday.',
        rubric: { criteria: [
          crit('types', 'Question types', 'Names at least three question types.', 40, [
            K.any('tfng', ['true/false', 'true, false', 'not given', 'yes/no'], 'You named a True/False/Not Given type.', 'Name True/False/Not Given or Yes/No/Not Given.'),
            K.any('match', ['matching', 'headings'], 'You named a matching type.', 'Name a matching type such as matching headings.'),
            K.any('completion', ['completion', 'sentence completion', 'summary', 'multiple choice', 'short-answer', 'short answer', 'diagram'], 'You named another type.', 'Name a third type such as sentence completion or multiple choice.'),
          ]),
          crit('activities', 'Specific practice', 'Describes concrete practice.', 25, [
            K.any('act', ['practise', 'practice', 'summarise', 'summarize', 'write', 'check', 'underline', 'read', 'timed'], 'You described practice actions.', 'Describe what you will actually do for each type.'),
          ]),
          crit('review', 'Review method', 'Explains error review.', 20, [
            K.any('review', ['error log', 'mistake', 'review', 'cause', 'analy'], 'You described how you will review mistakes.', 'Explain how you will review your mistakes.'),
          ]),
          crit('length', 'Length', 'Writes at least 80 words.', 15, [
            K.words('len', 80, 'Your plan has enough detail.', 'Add more detail to reach about 90 words.'),
          ]),
        ] },
      }),
    ],
  },
};
