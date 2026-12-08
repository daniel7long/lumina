import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Bring everything together: build topic vocabulary, control grammar and pronunciation, practise with recordings and prepare for test day.',
  modules: {
    9: {
      summary: 'Vocabulary, grammar and pronunciation.',
      sessions: [{
        t: 'Range, accuracy and clarity',
        s: 'Collocations, idiomatic language, structures and sound.',
        md: `
## Lexical resource
Examiners listen for **range** and **accuracy**.
- **Topic vocabulary:** words about education, technology, environment, work, health, travel, culture.
- **Collocations:** *make a decision, take a break, heavy traffic, strong opinion, raise awareness.*
- **Less common words used correctly:** *rewarding, demanding, convenient, overcrowded.*
- **Idiomatic language** only when natural: *a piece of cake, once in a blue moon, hit the books.*
- **Paraphrase:** say the same thing in different words.

### Replace basic words
| Basic | More precise |
| --- | --- |
| good | rewarding, beneficial, enjoyable |
| bad | stressful, harmful, unpleasant |
| big | huge, considerable, spacious |
| very tired | exhausted |
| very interesting | fascinating |

Use words you can **say and use correctly**. A wrong word is worse than a simple word.

## Grammatical range
A range of structures, used with control:
- **Present perfect:** *I’ve been learning English since I was eight.*
- **Past simple and continuous:** *I was walking home when it started to rain.*
- **Conditionals:** *If I had more time, I would travel more.*
- **Relative clauses:** *My friend, who lives in Chicago, is visiting.*
- **Passive:** *The library was built in 1990.*
- **Comparatives:** *It’s much quieter than my hometown.*
- **Modals:** *You should try it. It might rain.*

## Common errors
| Error | Correction |
| --- | --- |
| He go to school. | He goes to school. |
| I am agree. | I agree. |
| Yesterday I go. | Yesterday I went. |
| two person | two people |
| more better | better |

Small slips are normal. **Repeated** errors with basic structures lower the grammar score.

## Pronunciation focus
- **Word stress:** *eCOnomy, ecoNOmic, economICal.*
- **Sentence stress:** stress key words.
- **Final consonants:** *asked, helped, lived.*
- **Intonation:** natural rises and falls, not flat speech.
- **Chunking:** group words in meaningful phrases with short pauses.
`,
        q: [
          mc('Which sentence uses a natural collocation?', 'I need to make a decision soon.', 'Make a decision is a standard collocation.', [
            ['I need to do a decision soon.', 'Do a decision is not natural.'],
            ['I need to hold a decision soon.', 'Hold a decision is not a natural collocation.'],
            ['I need to build a decision soon.', 'Build a decision is not natural.'],
          ]),
          mc('What is the problem with using a difficult word you do not know well?', 'You may use it incorrectly, which lowers accuracy', 'Accuracy matters as well as range.', [
            ['Difficult words are not allowed', 'They are allowed.'],
            ['They always raise your score', 'Incorrect use can lower it.'],
            ['The examiner cannot hear them', 'The problem is incorrect use.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Practice plan and test day.',
      sessions: [{
        t: 'Record, review, improve',
        s: 'A weekly routine and test-day habits.',
        md: `
## Weekly routine
| Day | Practice | Time |
| --- | --- | --- |
| 1 | Part 1: record answers to 10 questions | 20 min |
| 2 | Part 2: plan in 1 minute, speak for 2 minutes, record | 20 min |
| 3 | Part 3: answer 6 questions, 40 seconds each | 25 min |
| 4 | Review recordings with the four criteria | 20 min |
| 5 | Re-record your weakest answers; learn 10 topic words | 25 min |

## Self-assessment checklist
| Criterion | Ask yourself |
| --- | --- |
| Fluency and coherence | Did I keep going with few long pauses? Were my ideas organised? |
| Lexical resource | Did I use topic words and avoid repeating the same word? |
| Grammatical range and accuracy | Did I use different structures and keep tenses correct? |
| Pronunciation | Could a listener understand every word? Did I stress important words? |

## Get feedback
Practise with a teacher or friend who can **ask follow-up questions**. Ask them to note **two strengths and two problems**.

## Test-day habits
- **Arrive early** (or log in early) and check the **microphone and camera** for video-call tests.
- **Listen carefully** to each question.
- **Speak clearly** and not too fast.
- **Look at the examiner.**
- If you make a mistake, **correct it naturally** and continue.
- **Stay calm**: the examiner is not judging your opinions.

## Managing nerves
- Take a **breath** before the first answer.
- Remember that **natural mistakes** are normal.
- Think of Part 1 as a **conversation**.

## Use official information
Check **ielts.org** for the current format, rules and what to bring. In-person and video-call tests use the same format and criteria.
`,
        q: [
          mc('Which practice most directly helps you check pronunciation and fluency?', 'Recording yourself and listening back', 'You hear what the examiner hears.', [
            ['Reading silently', 'It does not train speaking.'],
            ['Writing notes only', 'It does not train speaking.'],
            ['Memorising answers', 'It does not train natural speech.'],
          ]),
          mc('What should you do if you make a mistake during the test?', 'Correct it naturally and continue', 'Self-correction is natural.', [
            ['Stop speaking', 'Silence lowers fluency.'],
            ['Apologise repeatedly', 'This wastes time.'],
            ['End the test', 'You should continue.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Language, Practice and Test Day',
    tasks: [
      mc('Which sentence is grammatically correct?', 'He goes to school by bus.', 'The third-person singular verb takes -s.', [
        ['He go to school by bus.', 'The verb needs -s.'],
        ['He going to school by bus.', 'The verb form is incorrect.'],
        ['He are go to school by bus.', 'The verb form is incorrect.'],
      ]),
      mc('Which word is a more precise alternative to “very interesting”?', 'fascinating', 'It is a stronger, more precise adjective.', [
        ['nice', 'It is vague.'],
        ['okay', 'It is vague.'],
        ['thing', 'It is not an adjective.'],
      ]),
      mc('Which is a correct second conditional sentence?', 'If I had more time, I would travel more.', 'If plus past simple, would plus verb is a second conditional.', [
        ['If I had more time, I will travel more.', 'The tenses do not match.'],
        ['If I have more time, I would travel more.', 'The tenses do not match.'],
        ['If I will have more time, I travel more.', 'The tenses are incorrect.'],
      ]),
      mc('What does the pronunciation criterion mainly assess?', 'How easily you can be understood', 'It focuses on intelligibility.', [
        ['Whether you sound like a native speaker', 'A particular accent is not required.'],
        ['How fast you speak', 'Speed is not the aim.'],
        ['How loudly you speak', 'Volume is not the aim.'],
      ]),
      mc('Which review question belongs to fluency and coherence?', 'Did I keep going with few long pauses and logical links?', 'It concerns smooth, organised speech.', [
        ['Did I use the correct tense?', 'It concerns grammar.'],
        ['Did I use topic vocabulary?', 'It concerns vocabulary.'],
        ['Could every word be understood?', 'It concerns pronunciation.'],
      ]),
      mc('Which is the best use of a practice partner?', 'Ask them to ask follow-up questions and give two strengths and two problems', 'It simulates the test and provides feedback.', [
        ['Ask them to answer for you', 'You need to speak.'],
        ['Ask them to read a script', 'It does not practise speaking.'],
        ['Ask them to stay silent', 'You need interaction.'],
      ]),
      wr({
        points: 15,
        prompt: 'Write a study plan (about 90–130 words) for one week of IELTS Speaking practice. Include practice for all three parts, how you will record and review yourself, and which of the four criteria you most want to improve.',
        scenario: 'You have one week before your IELTS Speaking test and want a realistic plan.',
        starter: 'This week I will practise Speaking by ',
        minWords: 80,
        checklist: ['A plan for Part 1, Part 2 and Part 3', 'Recording and reviewing', 'Naming a criterion to improve', 'Specific times or days'],
        modelAnswer: 'This week I will practise Speaking by working on all three parts. On Monday, I will record answers to ten Part 1 questions. On Tuesday, I will plan a Part 2 talk in one minute and speak for two minutes. On Wednesday, I will answer six Part 3 questions with a friend, who will ask follow-up questions. After each session, I will listen to my recording and check the four criteria. The criterion I most want to improve is fluency, because I pause too often to find words. On Friday, I will re-record my weakest answers and learn ten new topic words.',
        rubric: { criteria: [
          crit('parts', 'All three parts', 'Mentions Part 1, Part 2 and Part 3.', 35, [
            K.any('p1', ['part 1'], 'You mentioned Part 1.', 'Mention Part 1.'),
            K.any('p2', ['part 2'], 'You mentioned Part 2.', 'Mention Part 2.'),
            K.any('p3', ['part 3'], 'You mentioned Part 3.', 'Mention Part 3.'),
          ]),
          crit('review', 'Record and review', 'Describes recording and reviewing.', 25, [
            K.any('record', ['record', 'recording', 'listen back', 'review'], 'You described recording and reviewing.', 'Explain how you will record and review.'),
          ]),
          crit('criterion', 'Criterion', 'Names a criterion.', 20, [
            K.any('crit', ['fluency', 'pronunciation', 'vocabulary', 'lexical', 'grammar', 'coherence'], 'You named a criterion.', 'Name a criterion such as fluency or pronunciation.'),
          ]),
          crit('length', 'Length', 'Writes at least 80 words.', 20, [
            K.words('len', 80, 'Your plan has enough detail.', 'Add more detail to reach about 90 words.'),
          ]),
        ] },
      }),
      tf('IELTS Speaking marks you on whether your opinions are correct.', false, 'The examiner assesses language, not whether opinions are right, so the statement is false.', 'The examiner assesses your language. The statement is false.'),
    ],
  },
};
