import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Part 3 is a discussion about abstract ideas related to the Part 2 topic. Learn to give opinions with reasons, compare, speculate and handle difficult questions.',
  modules: {
    7: {
      summary: 'Abstract and opinion questions.',
      sessions: [{
        t: 'From personal to general',
        s: 'Opinions, comparison, causes and consequences.',
        md: `
## What Part 3 is
According to IELTS, Part 3 is a **discussion** with **further questions on the Part 2 topic, in more detail**. It lasts about **4–5 minutes**. The questions move from **personal experience** to **general and abstract ideas** (society, trends, the future).

## Original example
**Part 2 topic:** a place where you like to study.
**Part 3 questions:**
1. Why do some people prefer to study at home rather than in a library?
2. How has technology changed the way people study?
3. Do you think schools should teach students how to study effectively?

## Question types
| Type | Example | Language to use |
| --- | --- | --- |
| Opinion | Do you think…? | I believe… / In my view… |
| Comparison | How is… different from…? | Whereas…, compared with…, not as… as… |
| Cause | Why do people…? | One reason is that… / That’s probably because… |
| Consequence | What effects…? | As a result… / This could lead to… |
| Past/future | How has… changed? What will happen? | In the past…, nowadays…, in the future… |
| Speculation | What would happen if…? | If…, it would probably… |
| Evaluation | Is it a good thing? | On the whole… / There are pros and cons… |

## Model answer
> **Why do some people prefer to study at home?**
> I think there are a few reasons. Firstly, home is more comfortable, and you can decide your own schedule. In addition, some people find libraries too quiet or too crowded, depending on the time. However, I’d say studying at home can be harder if you live with family, because there are more distractions. So it really depends on the person.

## Extend answers
In Part 3, answers are **longer** than in Part 1: **four to six sentences** (about **30–45 seconds**). Use **reasons**, **examples** and **balance**.

## Phrases for balance
- *On the one hand… on the other hand…*
- *It depends on…*
- *Some people… whereas others…*
- *To a certain extent…*
- *I’d say the benefits outweigh the drawbacks.*
`,
        q: [
          mc('How are Part 3 questions different from Part 1 questions?', 'They are more abstract and ask for opinions on general issues', 'Part 3 discusses the topic in more detail and more generally.', [
            ['They are only about your name', 'Part 1 covers personal topics.'],
            ['They are always yes/no questions', 'They ask for extended answers.'],
            ['They are about the examiner', 'They are about general topics.'],
          ]),
          mc('Which phrase shows balance in an answer?', 'On the one hand… on the other hand…', 'It presents two sides.', [
            ['I refuse to answer', 'It does not respond.'],
            ['Yes. Next.', 'It is too short.'],
            ['Obviously always', 'It is not balanced.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Handling difficult questions.',
      sessions: [{
        t: 'Buy time, recover and use precise language',
        s: 'Strategies when a question is hard or unfamiliar.',
        md: `
## When the topic is unfamiliar
You do not need **expert knowledge**; you need **language**. Use general ideas about **people, society, technology, education, work and environment**.

## Buying time naturally
- *That’s a really interesting question…*
- *Let me think… I suppose…*
- *Well, there are a few ways to look at it…*
- *I haven’t thought about that much, but I’d say…*

## If you do not understand
- *Sorry, could you repeat that, please?*
- *Do you mean…?*

## Hedging and softening
Hedging makes opinions sound reasonable:
- *It seems to me that…*
- *I’d say that…*
- *To some extent…*
- *Generally speaking…*
- *It’s probably…*

## Speculating
- *If more people worked from home, cities would probably be quieter.*
- *It might lead to…* / *It could result in…*
- *In the future, I think we will see…*

## Original practice questions
1. Do you think people spend too much time on their phones?
2. What kinds of jobs might disappear in the future?
3. How can governments encourage people to use public transport?

## Model answer
> **Do you think people spend too much time on their phones?**
> To some extent, yes. I’d say many people check their phones out of habit rather than need, which can affect concentration and even conversation. However, phones are also useful for learning and keeping in touch with family, so the problem is probably not the device itself but how we use it. In my view, it would help if people set limits, for example, turning off notifications during meals.

## Common problems
- **Too short.**
- **Repeating the same words.**
- **Memorised “opinion speeches.”**
- **Going off topic.**
- **Long silence.**

## Practice
Answer each question in **30–45 seconds**. Record yourself and check: **opinion, reason, example, balance.**
`,
        q: [
          mc('Which sentence is an example of hedging?', 'It seems to me that people check their phones too often.', 'It softens the opinion.', [
            ['Phones are absolutely terrible.', 'It is extreme.'],
            ['Everyone always does this.', 'It is extreme.'],
            ['No one can ever stop.', 'It is extreme.'],
          ]),
          mc('What should you say if you did not understand a question?', 'Sorry, could you repeat that, please?', 'You may ask for repetition.', [
            ['Nothing', 'Silence lowers fluency.'],
            ['I do not care', 'It is not appropriate.'],
            ['That is a stupid question', 'It is not appropriate.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Part 3: Discussion',
    tasks: [
      mc('About how long is Part 3?', '4–5 minutes', 'Part 3 is a short discussion.', [
        ['One minute', 'This is too short.'],
        ['10 minutes', 'This is too long.'],
        ['15 minutes', 'This is longer than the whole test.'],
      ]),
      mc('Which phrase introduces a cause?', 'One reason is that…', 'It introduces a cause.', [
        ['In the future…', 'It refers to time.'],
        ['On the whole…', 'It evaluates.'],
        ['As a result…', 'It introduces a consequence.'],
      ]),
      mc('Which phrase introduces a consequence?', 'As a result…', 'It introduces a result.', [
        ['One reason is that…', 'It gives a cause.'],
        ['For instance…', 'It gives an example.'],
        ['In my view…', 'It gives an opinion.'],
      ]),
      mc('Which sentence speculates about the future?', 'In the future, I think we will see more remote work.', 'It predicts the future.', [
        ['In the past, people used to commute.', 'It refers to the past.'],
        ['I work from home.', 'It refers to the present.'],
        ['I worked from home yesterday.', 'It refers to the past.'],
      ]),
      mc('You do not know much about a topic. What is the best strategy?', 'Use general ideas and show your language', 'The test assesses language, not knowledge.', [
        ['Say you cannot answer', 'You can give general ideas.'],
        ['Stay silent', 'Silence lowers fluency.'],
        ['Change to another topic', 'You should respond.'],
      ]),
      mc('Which answer is better developed?', 'I think so, because phones affect concentration; for example, many students check them during class.', 'It has an opinion, a reason and an example.', [
        ['Yes.', 'It is too short.'],
        ['Maybe.', 'It is too short.'],
        ['I do not know.', 'It does not answer.'],
      ]),
      wr({
        points: 20,
        prompt: 'Write answers (about 120–170 words in total) to these Part 3 questions as you would speak them: (1) Why do some people prefer to study at home rather than in a library? (2) Do you think schools should teach students how to study effectively? Give an opinion, a reason and an example or balance for each.',
        scenario: 'Practise extended Part 3 answers. Write them naturally, then say them aloud and record yourself.',
        starter: '1. I think there are a few reasons. ',
        minWords: 100,
        checklist: ['An opinion for each question', 'A reason', 'An example or balance', 'Linking and hedging language'],
        modelAnswer: '1. I think there are a few reasons. Firstly, home is more comfortable, and you can set your own schedule. In addition, some people find libraries too crowded at busy times. However, studying at home can be harder if you live with family, so it really depends on the person. 2. In my view, yes, schools should teach study skills. Many students work hard but use ineffective methods, such as simply rereading notes. If schools taught techniques like planning and self-testing, students would probably learn more in less time. For example, a short weekly lesson on time management could make a big difference.',
        rubric: { criteria: [
          crit('opinion', 'Opinions', 'States opinions.', 25, [
            K.any('opinion', ['i think', 'in my view', 'i believe', 'i’d say', "i'd say", 'to some extent'], 'You stated opinions.', 'State an opinion with I think or In my view.'),
          ]),
          crit('support', 'Reasons and examples', 'Gives reasons and examples.', 35, [
            K.any('reason', ['because', 'one reason', 'firstly', 'in addition', 'so that'], 'You gave reasons.', 'Give a reason.'),
            K.any('example', ['for example', 'for instance', 'such as'], 'You gave an example.', 'Add an example.'),
          ]),
          crit('balance', 'Balance and hedging', 'Shows balance or hedging.', 20, [
            K.any('balance', ['however', 'depends', 'on the other hand', 'to some extent', 'probably', 'it seems'], 'You showed balance or hedging.', 'Add however, it depends or probably.'),
          ]),
          crit('length', 'Length', 'Writes at least 100 words.', 20, [
            K.words('len', 100, 'Your answers have enough detail.', 'Add more detail to reach about 120 words.'),
          ]),
        ] },
      }),
    ],
  },
};
