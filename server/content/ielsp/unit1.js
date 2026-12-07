import { mc, tf } from '../builder.js';

export default {
  summary: 'Learn how the IELTS Speaking test is organised and marked, then build the delivery habits that every part rewards.',
  modules: {
    1: {
      summary: 'Format, timing and criteria.',
      sessions: [{
        t: 'What the IELTS Speaking test looks like',
        s: 'Three parts, 11–14 minutes and four criteria.',
        md: `
## Course note
This course is independent preparation. It is **not** made by IELTS, the British Council, IDP or Cambridge, and every question and model answer is original. Lumina cannot record or score speech, so you must **say everything aloud** and, if you can, **record yourself**. Check **ielts.org** for current details.

## The test at a glance
According to IELTS, Speaking is a **recorded, face-to-face interview with an examiner**. It lasts **11–14 minutes** and has **three parts**. The Speaking test is the same for Academic and General Training.

| Part | What happens | About |
| --- | --- | --- |
| 1: Introduction and interview | The examiner asks about you and familiar topics such as home, family, studies or interests | 4–5 minutes |
| 2: Long turn | You receive a topic card, have **one minute to prepare**, then speak for **up to two minutes**; the examiner then asks one or two general questions on the topic | 3–4 minutes |
| 3: Discussion | Further questions on the Part 2 topic, in more detail and more abstractly | 4–5 minutes |

## Delivery
IELTS Speaking is conducted with a **certified examiner**, in person at a test centre or, for IELTS Online and some other options, by **video call**. The format and criteria are the same. Listening, Reading and Writing are taken on the same day, and the Speaking test may be held on a different day arranged by the test centre, so check your booking.

## The four criteria
Each is **equally weighted**, and your Speaking band is the average:
1. **Fluency and coherence:** speaking at length without noticeable effort and with logical organisation.
2. **Lexical resource:** range and accuracy of vocabulary.
3. **Grammatical range and accuracy:** a variety of structures used correctly.
4. **Pronunciation:** how easily you can be understood, including stress, rhythm and intonation.

The Speaking band (1–9, in whole or half bands) is one of four skill bands. The overall band is the average of the four, rounded to the nearest half band.

## Important facts
- There is **no right or wrong opinion**. The examiner assesses **language**.
- You **do not need to be formal**, but you must be **clear**.
- **Memorised answers** are not rewarded and can be recognised by examiners.
`,
        q: [
          mc('How many parts does the IELTS Speaking test have?', '3', 'IELTS lists three parts.', [
            ['2', 'There are three parts.'],
            ['4', 'This is the number of Listening parts.'],
            ['5', 'There are three parts.'],
          ]),
          mc('In Part 2, how long do you have to prepare?', 'One minute', 'IELTS gives one minute to prepare.', [
            ['Thirty seconds', 'The preparation time is one minute.'],
            ['Five minutes', 'The preparation time is one minute.'],
            ['No time at all', 'You have one minute.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Fluency, pronunciation and confidence.',
      sessions: [{
        t: 'Speaking naturally and clearly',
        s: 'Fluency, stress, intonation and repair.',
        md: `
## Fluency is not speed
Fluency means speaking **smoothly and with logic**, not as fast as possible.
- **Few long pauses** while searching for words.
- **Self-correction is natural** (*I went to… sorry, I travelled to…*).
- **Fillers** are acceptable in moderation (*well, let me think, actually*).
- **Logical links** keep ideas connected (*because, so, however, for example*).

## Extend your answers
A one-word or one-sentence answer does not show fluency. Use the pattern:
**Answer → reason → example.**
> **Examiner:** Do you enjoy cooking?
> **Candidate:** Yes, I do, mostly because it helps me relax after a long day. For example, last weekend I tried a new pasta recipe, and it was really satisfying.

## Pronunciation
- **Word stress:** *PHOtograph, phoTOgrapher, photoGRAPHic.*
- **Sentence stress:** stress the **content words** (nouns, main verbs, adjectives).
- **Rhythm:** English is stress-timed; unstressed words are short.
- **Intonation:** fall at the end of statements; rise at the end of yes/no questions.
- **Individual sounds:** focus on sounds that cause misunderstanding.
- **Linking:** *turn it off → tur-ni-toff.*

Your accent is **not** assessed as such; **intelligibility** is.

## Repair strategies
If you forget a word:
- **Paraphrase:** *the place where you borrow books* (library).
- **Use a general word** then add detail: *a kind of… it’s used for…*
- **Say it again** in different words: *What I mean is…*

## Buying time naturally
- *That’s an interesting question…*
- *Let me think about that for a moment…*
- *Well, it depends…*
Use them **briefly** and then answer.

## Practice
1. Record yourself answering one question for 30 seconds.
2. Listen for **long pauses**, **repetition** and **unclear words**.
3. Re-record, fixing one thing at a time.
`,
        q: [
          mc('Which description best fits good fluency?', 'Speaking smoothly with logical links and few long pauses', 'Fluency is about smooth, organised speech.', [
            ['Speaking as fast as possible', 'Speed is not the same as fluency.'],
            ['Never correcting yourself', 'Self-correction is natural.'],
            ['Using very formal words only', 'Formality is not required.'],
          ]),
          mc('What should you do if you forget a word?', 'Paraphrase and keep speaking', 'Paraphrase keeps the conversation flowing.', [
            ['Stop speaking', 'Silence lowers fluency.'],
            ['Say you cannot continue', 'You can paraphrase.'],
            ['Switch to your own language', 'The test is in English.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · The IELTS Speaking Test',
    tasks: [
      mc('How long does the IELTS Speaking test last, according to IELTS?', '11–14 minutes', 'IELTS lists 11–14 minutes.', [
        ['2–3 minutes', 'This is too short.'],
        ['30 minutes', 'This is the Listening test time.'],
        ['45 minutes', 'This is too long.'],
      ]),
      mc('Which part gives you a topic card?', 'Part 2', 'Part 2 uses a task card.', [
        ['Part 1', 'Part 1 is an interview on familiar topics.'],
        ['Part 3', 'Part 3 is a discussion.'],
        ['None', 'Part 2 uses a card.'],
      ]),
      mc('Which of these is NOT a Speaking criterion?', 'Handwriting', 'Speaking is spoken, so handwriting is not assessed.', [
        ['Pronunciation', 'This is a criterion.'],
        ['Fluency and coherence', 'This is a criterion.'],
        ['Lexical resource', 'This is a criterion.'],
      ]),
      mc('Which answer is more fluent and developed?', 'Yes, I enjoy it because it helps me relax, and last weekend I tried a new recipe.', 'It gives an answer, a reason and an example.', [
        ['Yes.', 'It is too short.'],
        ['Cooking.', 'It is a single word.'],
        ['I do not know.', 'It does not answer.'],
      ]),
      mc('What is assessed in pronunciation?', 'How easily you can be understood', 'Intelligibility is the focus, not an accent.', [
        ['Whether you have a British accent', 'A particular accent is not required.'],
        ['How loudly you speak', 'Volume is not the criterion.'],
        ['How fast you speak', 'Speed is not the criterion.'],
      ]),
      mc('Which phrase buys a little time naturally?', 'That’s an interesting question…', 'It is a natural way to start while thinking.', [
        ['I refuse to answer.', 'It is not appropriate.'],
        ['Next question.', 'You should answer.'],
        ['Silence.', 'It does not show fluency.'],
      ]),
      tf('A memorised answer that does not match the question is rewarded in IELTS Speaking.', false, 'Memorised answers are not rewarded, so the statement is false.', 'Answers must respond to the question. The statement is false.'),
    ],
  },
};
