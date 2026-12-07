import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Review all six question types with the best strategy for each, then plan your practice and your test day.',
  modules: {
    9: {
      summary: 'All six question types.',
      sessions: [{
        t: 'A strategy for each question type',
        s: 'Multiple choice, matching, labelling, completion, sentence completion and short answer.',
        md: `
## The six types
| Type | What you do | Key strategy |
| --- | --- | --- |
| Multiple choice | Choose the best answer(s) | Listen for the idea; options are paraphrased; beware rejected options |
| Matching | Match options to items | Write initials; listen for who or what each is linked to |
| Plan, map or diagram labelling | Label a plan or diagram | Study the map; follow direction words |
| Form, note, table, flow-chart, summary completion | Fill gaps | Predict word type; follow the word limit |
| Sentence completion | Complete sentences | Read the sentence parts; the answer fits grammatically |
| Short-answer questions | Answer briefly | Find the question word; keep to the word limit |

## Distractors
IELTS Listening is designed so that **the first mention is often not the answer**. Watch for:
- **Correction:** *Tuesday… no, sorry, Thursday.*
- **Rejection:** *We considered a bus tour, but it was too expensive.*
- **Contrast:** *At first it seemed like a good idea; however…*
- **Similar words:** *fifteen / fifty*, *can / can’t.*

## Example (original)
> **Speaker:** We could hold the meeting on Monday, but several people are away, so Wednesday would be better. Actually, Wednesday is the day of the museum visit, so let’s say Thursday.
> **Question:** The meeting will be on ____. → **Thursday**

Monday and Wednesday are **distractors**.

## Sentence completion
Read the sentence **before** the recording and decide the **word type**.
> The study found that most participants preferred ____ lessons. (ONE WORD)
> The recording says: *“…most participants preferred online lessons.”* → **online**

## Answering when you are unsure
There is **no negative marking**. Always write an answer. Use the grammar of the gap and the topic to guess.

## Paraphrase examples
| Question | Recording |
| --- | --- |
| cost | price, fee, charge |
| begin | start, kick off |
| a large number of | many, plenty of |
| difficult | challenging, tough |
`,
        q: [
          mc('A speaker says, “We could meet on Monday, but Wednesday would be better. Actually, Thursday is best.” What is the final answer?', 'Thursday', 'The last correction is Thursday.', [
            ['Monday', 'This was rejected.'],
            ['Wednesday', 'This was replaced.'],
            ['Friday', 'This day is not mentioned.'],
          ]),
          mc('Why should you always write an answer, even a guess?', 'There is no negative marking', 'A wrong answer does not lose marks.', [
            ['Guesses are always correct', 'Guesses can be wrong.'],
            ['Blank answers lose marks', 'Blank answers just earn nothing.'],
            ['It is required by the instructions', 'It is a strategy, not a rule.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Practice plan and test day.',
      sessions: [{
        t: 'Training your ear and preparing for the computer test',
        s: 'A weekly routine, error review and test-day habits.',
        md: `
## Weekly listening routine
| Day | Practice | Time |
| --- | --- | --- |
| 1 | One IELTS-style Part 1 and Part 2 | 25 min |
| 2 | Dictation: write 60 seconds of a lecture exactly, then check | 20 min |
| 3 | One Part 3 and Part 4 | 30 min |
| 4 | Shadowing: repeat short clips of different accents | 20 min |
| 5 | Review your errors and spelling list | 20 min |

## Accents
IELTS uses **British, Australian, New Zealand and North American** accents. Listen to **podcasts, news and lectures** from all of them.

## Error log
After each test, record each mistake and name the cause:
- **Spelling**
- **Missed number or correction**
- **Did not recognise paraphrase**
- **Lost concentration**
- **Did not read ahead**

## Dictation and shadowing
- **Dictation** trains accuracy and spelling.
- **Shadowing** trains rhythm and reduces the shock of fast speech.

## Test-day habits
- Use the **preparation time** to read ahead.
- Keep your eyes **one question ahead**.
- **Type answers** as you hear them, then check spelling in any review time.
- Use official IELTS information at **ielts.org** for the latest rules.

## Mindset
Missing one answer does not ruin the test. Reset and focus on the next question.
`,
        q: [
          mc('Which practice most directly trains spelling accuracy for Listening?', 'Dictation', 'You write exactly what you hear and then check.', [
            ['Reading silently', 'This does not train listening spelling.'],
            ['Watching videos with no sound', 'There is no listening.'],
            ['Memorising scripts', 'This does not train accuracy.'],
          ]),
          mc('How many accent groups does IELTS name for Listening recordings?', 'Four (British, Australian, New Zealand and North American)', 'IELTS lists these four accent groups.', [
            ['One', 'IELTS uses several accents.'],
            ['Two', 'IELTS names four accent groups.'],
            ['Ten', 'IELTS names four accent groups.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Question Types and Test Strategy',
    tasks: [
      mc('Which question type often needs initials next to your notes?', 'Matching', 'You track who or what each option is linked to.', [
        ['Spelling', 'This is not a question type.'],
        ['Numbers', 'This is not a question type.'],
        ['Pronunciation', 'This is not a Listening question type.'],
      ]),
      mc('A speaker says, “We considered a bus tour, but it was too expensive.” Is a bus tour the answer to “What will they do?”', 'No, it was rejected', 'The speaker rejects the bus tour.', [
        ['Yes, it was mentioned first', 'The first mention is often a distractor.'],
        ['Yes, because it is not cheap', 'The speaker rejects it.'],
        ['It cannot be decided', 'The speaker clearly rejects it.'],
      ]),
      mc('Which is the best way to reduce lost marks from spelling?', 'Practise with dictation and a spelling list', 'This builds accuracy.', [
        ['Write quickly and never check', 'This increases errors.'],
        ['Ignore spelling', 'Spelling counts.'],
        ['Use abbreviations', 'Abbreviations may be marked wrong.'],
      ]),
      mc('Which word in the recording is likely to paraphrase “cost”?', 'fee', 'Fee and cost have similar meanings.', [
        ['date', 'This is not a synonym.'],
        ['place', 'This is not a synonym.'],
        ['name', 'This is not a synonym.'],
      ]),
      mc('What is the best response if you miss an answer?', 'Move on to the next question immediately', 'The recording continues.', [
        ['Stop and think about it', 'You will miss the next answer.'],
        ['Wait for the repeat', 'There is no repeat.'],
        ['Skip the rest of the part', 'You can still gain marks.'],
      ]),
      mc('Which of these helps you keep up with fast speech?', 'Shadowing short clips', 'It trains you to follow rhythm and speed.', [
        ['Reading only', 'It does not train listening.'],
        ['Turning on subtitles every time', 'This reduces listening practice.'],
        ['Memorising answers', 'This does not build a skill.'],
      ]),
      wr({
        points: 15,
        prompt: 'Write a study plan (about 90–130 words) for one week of IELTS Listening practice. Include at least three activities (for example, dictation, shadowing and a timed part), how long each takes, and how you will review mistakes.',
        scenario: 'You have one week to improve your IELTS Listening score and want a realistic routine.',
        starter: 'This week I will practise Listening by ',
        minWords: 80,
        checklist: ['At least three activities', 'A time for each', 'A method for reviewing mistakes', 'Mention of accents or spelling'],
        modelAnswer: 'This week I will practise Listening by doing three types of activity. On Monday and Thursday, I will do one timed Part 1 and Part 2, which takes about twenty-five minutes. On Tuesday, I will do a sixty-second dictation of a lecture and check my spelling. On Friday, I will shadow short clips from podcasts in British and Australian accents for twenty minutes. After every practice, I will update my error log and note whether each mistake was spelling, a missed correction or a paraphrase I did not recognise. On Sunday, I will review the log and write ten words I often misspell.',
        rubric: { criteria: [
          crit('activities', 'Activities', 'Names at least three activities.', 35, [
            K.any('dictation', ['dictation'], 'You named dictation.', 'Include dictation.'),
            K.any('shadow', ['shadow'], 'You named shadowing.', 'Include shadowing.'),
            K.any('timed', ['timed', 'part 1', 'part 2', 'part 3', 'part 4', 'practice test'], 'You named a timed or part practice.', 'Include a timed part or practice test.'),
          ]),
          crit('time', 'Time', 'Gives time for activities.', 20, [
            K.any('time', ['minutes', 'minute', 'hour', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], 'You gave time or days.', 'Say how long or on which days you will practise.'),
          ]),
          crit('review', 'Review', 'Describes reviewing mistakes.', 30, [
            K.any('review', ['error log', 'mistake', 'review', 'spelling', 'check'], 'You described how to review mistakes.', 'Explain how you will review mistakes.'),
          ]),
          crit('length', 'Length', 'Writes at least 80 words.', 15, [
            K.words('len', 80, 'Your plan has enough detail.', 'Add more detail to reach about 90 words.'),
          ]),
        ] },
      }),
    ],
  },
};
