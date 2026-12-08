import { mc, tf } from '../builder.js';

export default {
  summary: 'Learn how the IELTS Listening test is built and scored, then build the habits that matter when a recording plays only once.',
  modules: {
    1: {
      summary: 'Format, bands and timing.',
      sessions: [{
        t: 'What the IELTS Listening test looks like',
        s: 'Four parts, 40 questions, played once.',
        md: `
## Course note
This course is independent preparation. It is **not** made by IELTS, the British Council, IDP or Cambridge, and all scripts and questions are original. Check **ielts.org** for current details.

## How to use the scripts
Lumina cannot play audio, so each practice appears as a **transcript**. For real practice:
1. Ask a friend to **read the script aloud once** at natural speed (or use text-to-speech), while you **do not look** at it.
2. Answer the questions from what you hear and your notes.
3. Then read the transcript to see what you missed.

If you read first, you lose the real challenge: the recording plays **only once**.

## The test at a glance
According to IELTS:

| Feature | Detail |
| --- | --- |
| Time | **About 30 minutes** |
| Parts | **4**, with **10 questions each** (40 in total) |
| Marks | 1 mark per correct answer |
| Delivery | Recordings are played **once only** |
| Accents | British, Australian, New Zealand and North American |
| Order | Questions follow **the order of information** in the recording |

| Part | Situation |
| --- | --- |
| 1 | A conversation between two speakers on an everyday social topic |
| 2 | A monologue (one main speaker) on an everyday topic |
| 3 | A conversation between two main speakers in an educational or training setting, such as students with a possible tutor |
| 4 | A monologue on an academic subject |

## Six question types
IELTS lists: multiple choice; matching; plan, map or diagram labelling; form, note, table, flow-chart or summary completion; sentence completion; and short-answer questions.

## Scoring
Your raw score out of 40 converts to a **band from 1 to 9**, in whole or half bands. IELTS publishes averages that vary slightly between versions: about **16 correct is Band 5, 23 is Band 6, 30 is Band 7 and 35 is Band 8**.

## Delivery
IELTS is now mostly delivered on computer. You listen on headphones and **type your answers as you hear them**. Spelling counts.
`,
        q: [
          mc('How many times is each IELTS Listening recording played?', 'Once', 'IELTS says recordings are played once only.', [
            ['Twice', 'Recordings are not repeated.'],
            ['Three times', 'Recordings are not repeated.'],
            ['As many times as you want', 'Recordings are not repeated.'],
          ]),
          mc('Which part is a monologue on an academic subject?', 'Part 4', 'Part 4 is one speaker on an academic subject.', [
            ['Part 1', 'Part 1 is a conversation on a social topic.'],
            ['Part 2', 'Part 2 is a monologue on an everyday topic.'],
            ['Part 3', 'Part 3 is a conversation in an educational setting.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Active listening skills.',
      sessions: [{
        t: 'Read ahead, predict, listen for signposts',
        s: 'The habits that work in every part.',
        md: `
## Use the preparation time
Before each part you have time to **read the questions**. Use it fully:
- Read the **instructions** and the **word limit**.
- **Underline keywords** in each question.
- **Predict the type of answer**: a name, number, date, place, adjective or noun.
- Notice the **order** of the questions: they follow the recording.

## Listen for meaning and for signposts
Speakers use words that tell you where they are in the recording:
| Signpost | Meaning |
| --- | --- |
| first, then, next, finally | sequence |
| however, but, although | contrast |
| actually, in fact, I mean | correction or emphasis |
| the main reason is… | key point |
| moving on to… | change of topic |

## Distractors and corrections
IELTS often **changes the answer** within the recording.
> **A:** The class starts at nine.
> **B:** Actually, they moved it to ten thirty.
> The correct answer is **ten thirty**.

Do not write the first number you hear. Wait to see whether it is **corrected**.

## Paraphrase
The question and the recording use different words (*cost / price / charge*, *begin / start / commence*). Listen for the **idea**, not only the words.

## Write as you listen
- Write only the answer words (do not write whole sentences).
- If you miss an answer, **move on immediately**. Stay with the recording.
- Check **spelling** and the **word limit** when you review.

## Spelling and numbers
- Names may be **spelled out** letter by letter. Practise the English alphabet.
- Listen for **thirteen / thirty**, **fifteen / fifty** (stress differs: thirTEEN, THIRty).
- Write numbers as **digits** where possible.
`,
        q: [
          mc('A speaker says, “The workshop starts at nine… actually, it has been moved to ten thirty.” What is the answer to “Workshop start time”?', '10:30', 'The speaker corrects the first time.', [
            ['9:00', 'This was corrected.'],
            ['9:30', 'This time is not mentioned.'],
            ['10:00', 'This time is not mentioned.'],
          ]),
          mc('What should you do if you miss an answer?', 'Move on and keep listening', 'The recording plays once and the questions follow in order.', [
            ['Wait for the recording to repeat', 'It does not repeat.'],
            ['Stop listening to think about it', 'You will miss the next answer.'],
            ['Leave the test', 'You should finish the test.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · The IELTS Listening Test',
    tasks: [
      mc('How many questions are in the IELTS Listening test?', '40', 'There are 4 parts with 10 questions each.', [
        ['10', 'This is the number in one part.'],
        ['30', 'This is the approximate number of minutes.'],
        ['60', 'This is the Reading test time.'],
      ]),
      mc('About how long does the IELTS Listening test take?', 'About 30 minutes', 'IELTS lists approximately 30 minutes.', [
        ['About 10 minutes', 'This is too short.'],
        ['About 60 minutes', 'This is the time for Reading.'],
        ['About 90 minutes', 'This is far too long.'],
      ]),
      mc('Which statement about the order of questions is correct?', 'They follow the order of information in the recording', 'IELTS says the questions are in the same order as the recording.', [
        ['They are in random order', 'They follow the recording.'],
        ['They are in reverse order', 'They follow the recording.'],
        ['They are arranged alphabetically', 'They follow the recording.'],
      ]),
      mc('Which part is a conversation in an educational or training setting?', 'Part 3', 'Part 3 has two main speakers in an educational setting.', [
        ['Part 1', 'Part 1 is a social conversation.'],
        ['Part 2', 'Part 2 is an everyday monologue.'],
        ['Part 4', 'Part 4 is an academic monologue.'],
      ]),
      mc('A speaker says the fee is “fifty pounds.” Which written answer is correct?', '£50', 'Fifty is 50.', [
        ['£15', 'This would be fifteen.'],
        ['£5', 'This would be five.'],
        ['£500', 'This would be five hundred.'],
      ]),
      mc('Why should you underline keywords before the recording starts?', 'They help you recognize where each answer will be', 'They focus your listening.', [
        ['They give you the answers', 'They only help you find them.'],
        ['The recording repeats them', 'The recording is not repeated.'],
        ['You are not allowed to read the questions', 'You may read the questions.'],
      ]),
      tf('You can often use the first number you hear without waiting for a possible correction.', false, 'IELTS often corrects information, so the statement is false.', 'Speakers often correct themselves, so waiting is safer. The statement is false.'),
    ],
  },
};
