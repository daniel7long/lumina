import { mc, tf } from '../builder.js';

export default {
  summary: 'Learn how the IELTS Academic Reading test is built, how it is scored, and the reading skills that work on every question type.',
  modules: {
    1: {
      summary: 'Format, bands and time.',
      sessions: [{
        t: 'What the IELTS Academic Reading test looks like',
        s: 'Sections, questions, timing and bands.',
        md: `
## Course note
This course is independent preparation. It is **not** made by IELTS, the British Council, IDP or Cambridge, and all texts and questions are original. It covers the **Academic** module. IELTS also has a General Training module with different Reading texts, so check **ielts.org** for what you need and for the latest details.

## The test at a glance
According to IELTS, the Academic Reading test has:

| Feature | Detail |
| --- | --- |
| Time | **60 minutes** |
| Sections | **3** |
| Text length | **2,150–2,750 words** in total |
| Questions | **40**, each worth 1 mark |
| Text sources | Books, journals, magazines, newspapers and online resources, written for a non-specialist audience |
| Text types | Narrative, descriptive or discursive/argumentative; at least one text contains detailed logical argument |
| Extras | Texts may include diagrams, graphs or illustrations; technical words come with a simple definition |

On the computer-delivered test there is **no extra time** to transfer answers, so you type or select answers as you read. All IELTS tests are now mostly delivered on computer, with the same Reading content and scoring.

## Eleven question types
IELTS lists these: multiple choice; identifying information (True/False/Not Given); identifying the writer’s views or claims (Yes/No/Not Given); matching information; matching headings; matching features; matching sentence endings; sentence completion; summary, note, table or flow-chart completion; diagram label completion; and short-answer questions. This course teaches them in families.

## Scoring
Your raw score out of 40 converts to a **band from 1 to 9**, in whole and half bands. IELTS publishes averages that vary slightly from one test version to another. For Academic Reading, about **15 correct is Band 5, 23 is Band 6, 30 is Band 7 and 35 is Band 8**. The overall IELTS band is the **average of the four skills**, rounded to the nearest half band.

## Time plan
With 60 minutes for 40 questions and three texts, a common plan is **about 20 minutes per section**. Texts usually get harder, so Section 3 may need a little more time.
`,
        q: [
          mc('How many questions are in the IELTS Academic Reading test?', '40', 'IELTS lists 40 questions in 3 sections.', [
            ['13', 'This is roughly the number of questions in one section, not the whole test.'],
            ['30', 'This is not the number of questions.'],
            ['60', 'Sixty is the number of minutes, not questions.'],
          ]),
          mc('About how many correct answers out of 40 does IELTS give as an average for Academic Reading Band 7?', '30', 'IELTS lists about 30 for Band 7, though it varies slightly between versions.', [
            ['15', 'This is the average for Band 5.'],
            ['23', 'This is the average for Band 6.'],
            ['35', 'This is the average for Band 8.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Reading skills and strategy.',
      sessions: [{
        t: 'Skimming, scanning and paraphrase',
        s: 'Find answers fast and recognize rewording.',
        md: `
## Three reading modes
- **Skimming:** read the title, first sentences and last sentences quickly to find the **main idea and structure**.
- **Scanning:** look for **specific words, names, numbers or dates**.
- **Close reading:** read the sentence or two around the answer **carefully** to confirm the meaning.

## A method for every section
1. **Skim** the text for 1–2 minutes: topic, number of paragraphs and what each one does.
2. **Read the instructions** and the question carefully: note the **word limit**.
3. **Underline keywords** in each question (names, numbers, unusual words).
4. **Scan** for the keywords or their synonyms.
5. **Read closely** around the match and choose the answer.

## Paraphrase
IELTS rarely uses the same words in the question and the text. You must recognize **synonyms and rewording**.

| Question | Text |
| --- | --- |
| The cost of production **fell sharply** | Manufacturing expenses **dropped dramatically** |
| Most researchers **agree** | There is **broad consensus** among scientists |
| **Few** people attended | Only a **small number** came |
| It **was not effective** | The approach **failed to work** |

### Example
> **Text:** Candidates who prepared for at least six weeks were more likely to reach their target band.
> **Question:** Longer preparation was linked to better results. (True / False / Not Given)
> The text says six weeks or more made reaching the target **more likely**, so the statement is **True**.

## Order of answers
For most types (not the matching tasks), **answers appear in the same order as the questions** in the text. If you find question 7 in paragraph B, question 8 will be after it.

## Habits to build
- Do not read every word. Read to answer.
- Do not use outside knowledge. Use the text only.
- If you are stuck, **guess and move on**: there is no penalty for wrong answers.
- Check spelling when you copy words from the text.
`,
        q: [
          mc('A question says, “Manufacturing costs fell sharply.” Which text phrase is the best paraphrase?', 'Production expenses dropped dramatically', 'It paraphrases both the topic and the change.', [
            ['Manufacturing costs remained steady', 'This says the opposite.'],
            ['Production increased dramatically', 'This changes what increased.'],
            ['Manufacturing began in the 1990s', 'This gives a date, not a change in cost.'],
          ]),
          mc('Which approach is best when you cannot find an answer after a reasonable time?', 'Make a guess and move on', 'There is no penalty for wrong answers, and time is limited.', [
            ['Leave it blank', 'A blank cannot score a mark.'],
            ['Spend ten minutes on it', 'You lose time for other questions.'],
            ['Use outside knowledge', 'Answers must come from the text.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · The IELTS Academic Reading Test',
    tasks: [
      mc('How long is the Academic Reading test?', '60 minutes', 'IELTS lists 60 minutes.', [
        ['30 minutes', 'This is the time for the Listening test.'],
        ['40 minutes', 'This is the number of questions.'],
        ['90 minutes', 'This is longer than the test.'],
      ]),
      mc('How many sections does the Academic Reading test have?', '3', 'IELTS lists 3 sections.', [
        ['2', 'There are 3 sections.'],
        ['4', 'This is the number of Listening parts.'],
        ['11', 'This is the number of question types.'],
      ]),
      mc('Which statement about IELTS Reading answers is correct?', 'You should use only the information in the text', 'Outside knowledge can lead to wrong answers.', [
        ['Your own knowledge is more reliable than the text', 'Answers are based on the text.'],
        ['Wrong answers lose marks', 'There is no penalty for wrong answers.'],
        ['The questions always use the same words as the text', 'IELTS uses paraphrase.'],
      ]),
      mc('Which reading mode is best for finding a date such as “1998”?', 'Scanning', 'You are looking for a specific detail.', [
        ['Skimming', 'Skimming finds the main idea.'],
        ['Reading every sentence closely', 'This wastes time on a detail.'],
        ['Translating the text', 'This is slow and not necessary.'],
      ]),
      mc('The four skill bands are 6.5, 6.5, 5.5 and 6.0. What is the overall band, using the IELTS rounding rule?', '6.0', 'The average is 6.125, which rounds to 6.0.', [
        ['6.5', 'The average is 6.125, not high enough to round to 6.5.'],
        ['5.5', 'The average is above 6.'],
        ['6.25', 'IELTS reports whole and half bands only.'],
      ]),
      mc('A text says, “Few commuters used the new service.” Which question statement paraphrases this?', 'Only a small number of commuters chose the new service', 'Few and a small number mean the same.', [
        ['Most commuters used the new service', 'This says the opposite.'],
        ['The new service was free', 'Cost is not mentioned.'],
        ['The service closed after a year', 'No closure is mentioned.'],
      ]),
      tf('On most question types, answers appear in the same order as the questions in the text.', true, 'Correct. This is true for most types, though not for matching tasks such as matching headings, features or information.', 'For most types the answers appear in order, so the statement is true.'),
    ],
  },
};
