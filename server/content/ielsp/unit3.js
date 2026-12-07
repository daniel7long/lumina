import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Part 2 is the long turn: one minute to prepare and up to two minutes to speak alone. Learn to plan quickly and develop a story with detail.',
  modules: {
    5: {
      summary: 'Using the task card and one minute.',
      sessions: [{
        t: 'Plan a two-minute talk in one minute',
        s: 'Read the card, make keyword notes and plan the structure.',
        md: `
## The format
According to IELTS, in Part 2 you receive **a card with a topic**, have **one minute to prepare**, and then speak for **up to two minutes**. The examiner then asks **one or two general questions** on the topic. You receive **paper and a pencil** to make notes.

## Original task card
> **Describe a place where you like to study.**
> You should say:
> - where it is
> - what it looks like
> - when you go there
> and explain why it is a good place to study.

## Using the minute
Write **keywords only**, not sentences.

| Prompt | Notes |
| --- | --- |
| where | uni library, 2nd floor, quiet corner |
| looks like | big windows, wooden tables, plants |
| when | weekday evenings, before exams |
| why good | quiet, no distractions, helpful staff, coffee nearby |

Add an **opening** and a **closing** idea (for example *a place that helped me pass my exams*).

## Cover every prompt
Use the **bullet points** as a guide. The final prompt (*explain why*) is often where you can show **reasons** and **opinions**.

## Structure of the talk
1. **Introduction:** name what you will talk about.
2. **Where / what:** description with detail.
3. **When / how often.**
4. **Why:** reasons, feelings, results.
5. **Closing:** one sentence.

## Model talk (about 1 minute 45 seconds when spoken)
> I’d like to talk about the library at my university, which is where I study most days. It’s on the second floor of the main building, in a quiet corner at the back. It’s quite a bright room, with big windows, wooden tables and a few plants, which makes it feel calm. I usually go there on weekday evenings, and especially before exams, when I stay for three or four hours. The main reason I like it is that it’s silent, so I can concentrate without any distractions. Another reason is that the staff are really helpful if I need to find a book, and there’s a café downstairs, so it’s easy to take a break. All in all, it’s a place that has really helped me stay focused.

## Do not stop early
If you finish before two minutes, **add detail**: a short story, a feeling, a comparison. The examiner will stop you at two minutes.
`,
        q: [
          mc('What should you write in your one minute of preparation?', 'Keywords for each prompt', 'Keywords help you speak freely without reading sentences.', [
            ['A complete script word for word', 'There is not enough time and it sounds unnatural.'],
            ['Nothing', 'Notes help you structure your talk.'],
            ['Only the first sentence', 'You need notes for the whole talk.'],
          ]),
          mc('How long can you speak in Part 2?', 'Up to two minutes', 'IELTS says up to two minutes.', [
            ['Exactly five minutes', 'The maximum is two minutes.'],
            ['Thirty seconds', 'You should aim for nearly two minutes.'],
            ['As long as you like', 'The examiner stops you at two minutes.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Speaking for two minutes.',
      sessions: [{
        t: 'Develop a story with detail and structure',
        s: 'Narrative language, descriptive detail and rounding-off questions.',
        md: `
## Developing content
When you describe a place, person, event or object, include:
- **Facts:** what, where, when, who.
- **Details:** colours, sizes, sounds, smells, feelings.
- **A short story or example.**
- **Reasons and comparisons:** *it’s much quieter than…*
- **Feelings and results:** *it made me feel…*

## Narrative language
| Function | Language |
| --- | --- |
| Start | I’d like to talk about… / One time I remember… |
| Sequence | First, Then, After that, In the end |
| Background | It was a sunny day, and we were… |
| Past habit | I used to go there every week. |
| Feelings | I was really excited / It was a bit stressful |
| Result | As a result, / That’s why |
| Closing | Overall, / All in all, |

## Original task card 2
> **Describe a time when you helped someone.**
> You should say:
> - who you helped
> - how you helped them
> - why they needed help
> and explain how you felt about it.

### Notes
- Who: neighbour, Mrs Lee, 70s
- How: carried shopping, fixed laptop
- Why: injured wrist
- Felt: proud, useful

## Model talk (about 1 minute 50 seconds)
> I’d like to talk about the time I helped my neighbour, Mrs Lee, who is in her seventies. A few months ago she injured her wrist, so she couldn’t carry heavy bags or use her laptop properly. I noticed her struggling with her shopping one afternoon, so I offered to carry it upstairs. After that, I started to pop in every few days to help with small jobs. One day I fixed her laptop, which had stopped connecting to the internet, and she was so relieved that she baked me a cake. I felt really proud, because it didn’t take much effort, but it made a big difference to her. It also made me realise how important it is to look out for the people living next door.

## Rounding-off questions
After your talk, the examiner may ask a short question, for example *Do you often help your neighbours?* Answer in **two or three sentences**.

## Time practice
Record a **two-minute** talk and check:
- Did you **cover every prompt**?
- Did you **keep going** for nearly two minutes?
- Did you use a **range of tenses**?
- Was your **pronunciation** clear?
`,
        q: [
          mc('In the neighbour talk, why was Mrs Lee unable to carry her shopping?', 'She had injured her wrist', 'The talk says she injured her wrist.', [
            ['She was out of town', 'This is not stated.'],
            ['She had a broken laptop', 'The laptop was another problem.'],
            ['She was too tired', 'This is not stated.'],
          ]),
          mc('What should you do if you finish your Part 2 talk early?', 'Add more detail, such as a short example or feeling', 'Developing your talk shows fluency and range.', [
            ['Stop and wait in silence', 'You should use the time.'],
            ['Repeat your first sentence', 'Repetition does not add detail.'],
            ['Ask the examiner a question', 'The talk should continue.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Part 2: The Long Turn',
    tasks: [
      mc('How long is the preparation time in Part 2?', 'One minute', 'IELTS gives one minute.', [
        ['Three minutes', 'The preparation time is one minute.'],
        ['Thirty seconds', 'The preparation time is one minute.'],
        ['Five minutes', 'The preparation time is one minute.'],
      ]),
      mc('What is the best use of notes?', 'Keywords that remind you of ideas', 'Keywords let you speak naturally.', [
        ['Whole sentences to read aloud', 'Reading is not natural.'],
        ['Translations of every word', 'You have no time.'],
        ['A list of grammar rules', 'It does not help you plan the talk.'],
      ]),
      mc('Which phrase helps you add sequence in a story?', 'After that', 'It marks the next event.', [
        ['However', 'It contrasts.'],
        ['In contrast', 'It contrasts.'],
        ['On the other hand', 'It contrasts.'],
      ]),
      mc('Which structure describes a past habit?', 'I used to go there every week.', 'Used to shows a past habit.', [
        ['I go there tomorrow.', 'It refers to the future.'],
        ['I will go there every week.', 'It refers to the future.'],
        ['I am going there every week.', 'It refers to present or future.'],
      ]),
      mc('What happens after your talk in Part 2?', 'The examiner asks one or two general questions', 'IELTS says the examiner asks one or two questions on the topic.', [
        ['The test ends', 'Part 3 follows.'],
        ['You write a summary', 'This is a speaking test.'],
        ['You take a break', 'There is no break between parts.'],
      ]),
      mc('Which sentence adds a useful feeling to a story?', 'I felt really proud, because it made a big difference to her.', 'It shows feeling and reason.', [
        ['It was a thing.', 'It is vague.'],
        ['I did it.', 'It adds no feeling.'],
        ['Yes.', 'It is too short.'],
      ]),
      wr({
        points: 20,
        prompt: 'Write notes and a model talk (about 160–220 words in total) for this task card: “Describe a useful object you own. You should say: what it is, how long you have had it, how you use it, and explain why it is useful to you.” First write keyword notes, then write the talk as you would speak it.',
        scenario: 'Practise planning a Part 2 talk in one minute, then say it aloud for about two minutes and record yourself.',
        starter: 'Notes: ',
        minWords: 110,
        checklist: ['Keyword notes for each prompt', 'A talk that covers every prompt', 'Reasons or feelings', 'A range of tenses', 'A closing sentence'],
        modelAnswer: 'Notes: what: laptop; how long: 3 yrs; use: study, design, video calls; why: portable, reliable, creative work.\n\nI’d like to talk about my laptop, which is probably the most useful thing I own. I’ve had it for about three years. I use it every day to study, to design interfaces and to join video calls with my family. Last year, I used it to finish a big project, and it never crashed once, even when I had ten programs open. The main reason it’s useful is that it’s portable, so I can work in the library or at a café. It’s also reliable, which matters because I often work to tight deadlines. All in all, it’s an object that helps me both study and be creative.',
        rubric: { criteria: [
          crit('notes', 'Notes', 'Includes keyword notes.', 20, [
            K.any('notes', ['notes', 'what:', 'how long', 'use:', 'why:'], 'You included notes.', 'Start with keyword notes for each prompt.'),
          ]),
          crit('prompts', 'Covers the prompts', 'Covers what, how long, how and why.', 35, [
            K.any('what', ['i’d like to talk about', "i'd like to talk about", 'my ', 'it is a', 'it’s a', "it's a"], 'You introduced the object.', 'Introduce the object.'),
            K.any('how long', ['years', 'months', 'since', 'for about', 'i’ve had', "i've had"], 'You said how long you have had it.', 'Say how long you have had it.'),
            K.any('why', ['because', 'the main reason', 'that’s why', "that's why", 'useful'], 'You explained why it is useful.', 'Explain why it is useful.'),
          ]),
          crit('language', 'Language', 'Uses a closing or linking.', 25, [
            K.any('link', ['all in all', 'overall', 'also', 'another reason', 'for example', 'last '], 'You used linking or closing language.', 'Add a closing such as All in all, or a link such as also.'),
          ]),
          crit('length', 'Length', 'Writes at least 110 words.', 20, [
            K.words('len', 110, 'Your talk has enough development.', 'Add more detail to reach about 160 words.'),
          ]),
        ] },
      }),
    ],
  },
};
