import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Part 1 is a short interview on familiar topics. Learn to give relaxed, extended answers with reasons and examples.',
  modules: {
    3: {
      summary: 'Familiar topics.',
      sessions: [{
        t: 'Home, studies, work and interests',
        s: 'What Part 1 sounds like.',
        md: `
## What Part 1 is
According to IELTS, Part 1 is an **introduction and interview** with questions about **you and familiar topics** such as home and family, studies or interests. It usually lasts **4–5 minutes**. The examiner first checks your identity, then asks about **two or three topics**, each with **three or four questions**.

## Typical topics
Hometown, accommodation, family, studies or work, daily routine, hobbies, food, travel, weather, technology, friends, music, shopping, sports.

## Original practice questions
**Studies**
1. What are you studying?
2. Why did you choose that subject?
3. What do you enjoy most about it?

**Hometown**
1. Where are you from?
2. What do you like about your hometown?
3. Has it changed much in recent years?

**Free time**
1. What do you like to do in your free time?
2. Do you prefer to relax alone or with others?
3. Is there a hobby you would like to try?

## Model answers
**What are you studying?**
> I’m studying human-computer interaction at a university in the United States. It’s a mix of design and computer science, so I spend a lot of time building prototypes and testing them with real users.

**What do you like about your hometown?**
> I really like how friendly the people are. It’s a medium-sized city, so it’s easy to get around, and there are lots of small restaurants where you can try local food.

## How long should answers be?
Aim for **two to four sentences** (about **15–30 seconds**). Do not give one-word answers, but do not give a speech either.

## Natural answer language
| Purpose | Language |
| --- | --- |
| Answer | Yes, I do… / Not really, I… / It depends… |
| Reason | …because… / The main reason is… |
| Example | For example… / Last week… |
| Preference | I’d rather… / I prefer… to… |
| Softening | To be honest… / I suppose… |
`,
        q: [
          mc('About how long should a typical Part 1 answer be?', 'Two to four sentences', 'This shows development without becoming a speech.', [
            ['One word', 'This does not show fluency.'],
            ['Five minutes', 'This is too long for Part 1.'],
            ['One long paragraph of ten sentences', 'This is too long for Part 1.'],
          ]),
          mc('Which Part 1 answer is the most developed?', 'Mostly because it helps me relax; for example, last weekend I cooked with my roommates.', 'It gives a reason and an example.', [
            ['Yes.', 'It is too short.'],
            ['Cooking is cooking.', 'It does not answer.'],
            ['No comment.', 'It does not answer.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Extending short answers.',
      sessions: [{
        t: 'Answer, reason, example, and a range of tenses',
        s: 'Add detail without losing control.',
        md: `
## The pattern
1. **Answer** directly.
2. Give a **reason**.
3. Add an **example** or detail.
4. (Optional) A short **comment**.

> **Question:** Do you often visit parks?
> **Answer:** Yes, quite often. I find that walking outside helps me clear my head after a day of study. For example, there’s a small park near my apartment, and I go there most evenings. It’s a really good way to unwind.

## Use different tenses
- **Present simple:** habits and facts (*I usually…*).
- **Past simple:** finished past events (*Last year I…*).
- **Present perfect:** experiences and change (*I’ve lived here since 2020*).
- **Future forms:** plans (*I’m going to…, I’d like to…*).
- **Conditionals:** hypotheticals (*If I had more time, I would…*).

### Example with several tenses
> **Question:** Did you enjoy your last holiday?
> **Answer:** I did, yes. We went to the coast for a week and the weather was perfect. I’ve been thinking about going back, and if I have time next summer, I’d like to stay for longer.

## Avoid
- **Repeating the question** word for word.
- **Long pauses** and **“um” in every sentence.**
- **Memorised speeches** about common topics.
- **Over-formal language** that does not sound natural.

## Vocabulary
Use **topic words and collocations**:
- *Hometown:* *a lively atmosphere, the cost of living, public transport, a bustling city*
- *Studies:* *a challenging course, a heavy workload, hands-on experience*
- *Free time:* *unwind, take up a hobby, catch up with friends*

## Part 1 practice routine
1. Choose a topic.
2. Record yourself answering **five questions**.
3. Listen and mark: **Did I give a reason? An example? Did I pause too long?**
`,
        q: [
          mc('Which sentence shows use of the present perfect?', 'I’ve lived in this city since 2020.', 'Have plus the past participle plus since shows the present perfect.', [
            ['I live in this city.', 'It is present simple.'],
            ['I lived in this city in 2020.', 'It is past simple.'],
            ['I will live in this city.', 'It is future.'],
          ]),
          mc('Why should you avoid memorised answers for common Part 1 topics?', 'They may not fit the question and are not rewarded', 'Answers must respond to what is asked.', [
            ['They are always too long', 'The issue is fit and naturalness.'],
            ['They are not allowed in any language', 'The issue is relevance.'],
            ['They improve pronunciation', 'They do not respond to the question.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Part 1: Introduction and Interview',
    tasks: [
      mc('About how long does Part 1 last?', '4–5 minutes', 'Part 1 is a short interview.', [
        ['One minute', 'This is too short.'],
        ['15 minutes', 'This is longer than the whole test.'],
        ['20 minutes', 'This is longer than the whole test.'],
      ]),
      mc('Which topic is typical for Part 1?', 'Your hometown', 'Part 1 uses familiar topics.', [
        ['International trade policy', 'This is more abstract and typical of Part 3.'],
        ['Quantum physics', 'This is not a Part 1 topic.'],
        ['Your opinion of a government budget', 'This is more abstract.'],
      ]),
      mc('Which is the best answer to “Do you like cooking?”', 'Yes, I do, because it helps me relax. Last weekend I made a curry for my friends.', 'It has an answer, a reason and an example.', [
        ['Yes.', 'It is too short.'],
        ['Cooking.', 'It is a single word.'],
        ['I cannot say.', 'It does not answer.'],
      ]),
      mc('Which sentence uses a conditional to talk about a hypothetical?', 'If I had more time, I would take up painting.', 'If plus past simple, would plus verb is a second conditional.', [
        ['I took up painting.', 'It is past simple.'],
        ['I am taking up painting.', 'It is present continuous.'],
        ['I always take up painting.', 'It is present simple.'],
      ]),
      mc('What should you do if you do not understand a Part 1 question?', 'Politely ask the examiner to repeat or explain it', 'You may ask for clarification.', [
        ['Stay silent', 'Silence lowers fluency.'],
        ['Say anything', 'Your answer should respond to the question.'],
        ['End the test', 'You can ask for repetition.'],
      ]),
      wr({
        points: 15,
        prompt: 'Write three Part 1 answers (about 90–130 words in total) as you would speak them. Questions: (1) What do you like to do in your free time? (2) Do you prefer to spend your free time alone or with others? (3) Is there a hobby you would like to try? Give an answer, a reason and an example for each.',
        scenario: 'Practise extending short answers. Write naturally, then say each answer aloud and record yourself.',
        starter: '1. I really enjoy ',
        minWords: 70,
        checklist: ['Three answers', 'A reason in each', 'At least one example', 'Natural spoken language'],
        modelAnswer: '1. I really enjoy cooking because it helps me relax after class. Last weekend I made a vegetable curry for my roommates. 2. I think I prefer spending time with others, mostly because conversation makes the time pass quickly. For example, we often have dinner together on Fridays. But I also need some quiet time alone to recharge. 3. I’d like to try rock climbing. I’ve heard it’s a good way to stay fit, and if I had more free time, I would join a climbing gym near my apartment.',
        rubric: { criteria: [
          crit('answers', 'Three answers', 'Answers all three questions.', 30, [
            K.any('a1', ['1.', 'free time', 'i really enjoy', 'i enjoy', 'i like'], 'You answered question 1.', 'Answer question 1.'),
            K.any('a2', ['2.', 'alone', 'with others', 'prefer'], 'You answered question 2.', 'Answer question 2.'),
            K.any('a3', ['3.', 'would like to try', "i'd like to try", 'i’d like to try', 'hobby'], 'You answered question 3.', 'Answer question 3.'),
          ]),
          crit('reasons', 'Reasons', 'Gives reasons.', 25, [
            K.any('because', ['because', 'mostly', 'the main reason', 'since', 'so that'], 'You gave reasons.', 'Add a reason with because.'),
          ]),
          crit('examples', 'Examples', 'Gives examples.', 25, [
            K.any('example', ['for example', 'for instance', 'last ', 'yesterday', 'once'], 'You gave an example.', 'Add an example, such as for example or last weekend.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answers have enough detail.', 'Add more detail to reach about 90 words.'),
          ]),
        ] },
      }),
    ],
  },
};
