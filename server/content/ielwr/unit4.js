import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Task 2 is worth twice as much as Task 1. Learn to read the question, plan a clear position and build a well-organised essay.',
  modules: {
    7: {
      summary: 'Understanding the question.',
      sessions: [{
        t: 'Essay types and a two-minute plan',
        s: 'Identify what the question asks, then choose a position.',
        md: `
## What Task 2 asks
You respond to **a point of view, an argument or a problem** in **at least 250 words**, in about **40 minutes**. The topics are of general interest. You are assessed on **task response**, **coherence and cohesion**, **lexical resource** and **grammatical range and accuracy**.

## Common question types
IELTS does not publish an official list of essay types, but most questions fall into these patterns.

| Type | Typical wording | What you must do |
| --- | --- | --- |
| Opinion | To what extent do you agree or disagree? | State and support your position |
| Discussion + opinion | Discuss both views and give your opinion. | Present both sides, then give your own view |
| Problem and solution | What problems does this cause? What can be done? | Explain problems and propose solutions |
| Advantages and disadvantages | Do the advantages outweigh the disadvantages? | Weigh both and give a judgement |
| Two-part question | Why is this happening? Is this positive or negative? | Answer **both** questions |

## Answer every part
Task response is lowered if you **miss a part** of the question. Underline **every instruction** in the prompt.

## Original question
> *Some people think that university education should be free for everyone. Others believe that students should pay for their own studies. Discuss both views and give your own opinion.*

**Two-minute plan:**
- View 1: free education: fairness, opens opportunity
- View 2: students pay: cost to taxpayers, commitment
- My opinion: partly free, with loans or support for those who need it

## Position
State your position **in the introduction** and keep it **consistent**. In a discussion essay, make clear which view you support.

## Ideas
Choose **two or three** main ideas and **develop** them. It is better to explain a few ideas well than to list many.
`,
        q: [
          mc('A question says, “Why is this happening? Is this a positive or negative development?” What kind of question is this?', 'A two-part question', 'It contains two separate questions to answer.', [
            ['An opinion question only', 'It asks two separate questions.'],
            ['A process description', 'This is a Task 1 type.'],
            ['A map description', 'This is a Task 1 type.'],
          ]),
          mc('What happens to Task Response if you answer only one part of a two-part question?', 'It is lowered', 'You must address every part of the question.', [
            ['Nothing, because one part is enough', 'You must answer every part.'],
            ['It is raised', 'Missing a part lowers it.'],
            ['It is not marked', 'It is marked and lowered.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Introductions, paragraphs and conclusions.',
      sessions: [{
        t: 'A clear four-paragraph structure',
        s: 'Introduction, two body paragraphs and a conclusion.',
        md: `
## Structure
| Paragraph | Purpose | Length |
| --- | --- | --- |
| Introduction | Paraphrase the topic and state your position | 2–3 sentences |
| Body 1 | One main idea, explained and supported | 5–6 sentences |
| Body 2 | A second main idea (or the other view) | 5–6 sentences |
| Conclusion | Summarise and restate your position | 2 sentences |

## Introduction
1. **Paraphrase** the topic (do not copy).
2. State the **position** (*This essay will argue that…*, *I believe that…*).

> *There is a debate about whether higher education should be funded by the state or by students. While there are strong arguments for free universities, I believe a shared system is fairer.*

## Body paragraph pattern (PEEL)
- **P**oint: topic sentence with the main idea.
- **E**xplanation: why or how.
- **E**xample: specific example or evidence.
- **L**ink: connect back to the question.

## Model essay (about 270 words)
> There is a debate about whether higher education should be funded by the state or by students. While there are strong arguments for free universities, I believe a shared system is fairer.
>
> Supporters of free education argue that it creates equal opportunity. When tuition is free, talented students from poorer families can study without fear of debt. For example, in several European countries where fees are low, a larger share of students come from low-income households. As a result, society benefits from a wider range of skilled graduates in areas such as medicine and engineering.
>
> On the other hand, those who believe students should pay make a fair point about cost. Universities are expensive to run, and if taxpayers fund them completely, money may be taken from other services such as schools and hospitals. In addition, students who pay at least part of the cost may take their studies more seriously, because they have invested in their own future. Furthermore, a country that funds universities entirely may have to raise taxes for everyone, including people who never attend.
>
> In my view, the best solution is a combined system. The government could cover most of the cost, while students repay a small amount after they graduate and begin earning. Students from low-income families could receive additional support so that money does not stop them from attending. This approach would also encourage graduates to value their education, since they would contribute to its cost.
>
> In conclusion, although free education promotes fairness, it places a heavy burden on public budgets. A system in which costs are shared protects opportunity while keeping education sustainable.

## Conclusion
Restate your position and summarise the **main reasons**. Do **not** introduce new ideas.

## Common problems
- No clear position.
- Paragraphs with **no explanation or example**.
- A conclusion that adds **new ideas**.
- **Copying** words from the question.
`,
        q: [
          mc('What should a conclusion do?', 'Summarise the main reasons and restate your position', 'It closes the essay without adding new ideas.', [
            ['Introduce a new main idea', 'New ideas belong in the body.'],
            ['Copy the introduction exactly', 'It should be a fresh summary.'],
            ['Ask a series of questions', 'A conclusion should answer, not ask.'],
          ]),
          mc('What does the “E” for example in PEEL provide?', 'Specific evidence or an example', 'The example supports the point.', [
            ['A new topic', 'The example supports the point.'],
            ['The conclusion', 'The conclusion is a separate paragraph.'],
            ['A list of vocabulary', 'The example is evidence.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Task 2: Essay Types and Structure',
    tasks: [
      mc('Which type of question says “Discuss both views and give your opinion”?', 'Discussion plus opinion', 'You present both views and then your own.', [
        ['Process', 'This is a Task 1 type.'],
        ['Map', 'This is a Task 1 type.'],
        ['Advantages only', 'It asks for views and an opinion.'],
      ]),
      mc('What should the introduction contain?', 'A paraphrase of the topic and your position', 'This gives the reader the topic and your answer.', [
        ['A new idea unrelated to the topic', 'It should introduce the topic.'],
        ['The full conclusion', 'The conclusion comes at the end.'],
        ['Only a quotation', 'You need to state your position.'],
      ]),
      mc('Which sentence is the best topic sentence for a body paragraph?', 'Supporters of free education argue that it creates equal opportunity.', 'It states one main idea.', [
        ['Education.', 'It is not a sentence with an idea.'],
        ['For example, many students.', 'It starts with an example and has no main idea.'],
        ['In conclusion, education is good.', 'It belongs in the conclusion.'],
      ]),
      mc('Which is the best way to develop a point?', 'Explain it and give a specific example', 'Development makes a point convincing.', [
        ['Repeat the same sentence', 'Repetition does not develop.'],
        ['Add a long list of ideas with no explanation', 'It lacks development.'],
        ['Move on without support', 'The point stays undeveloped.'],
      ]),
      mc('A student writes a conclusion that introduces a new argument. What is the problem?', 'A conclusion should not add new ideas', 'New ideas should be in the body paragraphs.', [
        ['The conclusion is too short', 'The problem is the new idea.'],
        ['The conclusion uses formal language', 'This is not a problem.'],
        ['The conclusion restates the position', 'This is good.'],
      ]),
      mc('A question asks “Why does this happen, and what can be done?” What should you do?', 'Answer both parts', 'Missing a part lowers Task Response.', [
        ['Answer only why', 'You must answer both.'],
        ['Answer only what can be done', 'You must answer both.'],
        ['Write about something else', 'You must answer the question.'],
      ]),
      wr({
        points: 20,
        prompt: 'Write the introduction and one body paragraph (about 110–160 words) for this question: “Some people think that children should start learning a foreign language at primary school. Others think it is better to wait until secondary school. Discuss both views and give your opinion.” State your position in the introduction and develop the body paragraph with an explanation and an example.',
        scenario: 'Practise writing an introduction and a developed body paragraph for a discussion essay.',
        starter: 'There is a debate about whether ',
        minWords: 100,
        checklist: ['A paraphrase of the topic', 'A clear position', 'A topic sentence', 'An explanation', 'A specific example'],
        modelAnswer: 'There is a debate about whether children should begin studying a foreign language in primary school or wait until they are older. While secondary school has some advantages, I believe that an early start is more effective.\n\nSupporters of early language learning argue that young children acquire pronunciation and vocabulary more naturally. Because they are less self-conscious than teenagers, they are more willing to speak and make mistakes. For example, children in many bilingual communities begin to use two languages in daily life before they are ten, and they often speak with a natural accent. As a result, starting early can give students a lasting advantage in both school and later careers.',
        rubric: { criteria: [
          crit('intro', 'Introduction with position', 'Paraphrases the topic and states a position.', 30, [
            K.any('topic', ['foreign language', 'language', 'primary school', 'secondary school'], 'You referred to the topic.', 'Paraphrase the topic of foreign language learning.'),
            K.any('position', ['i believe', 'in my opinion', 'i think', 'this essay', 'i would argue', 'i agree'], 'You stated a position.', 'State your position, such as I believe that…'),
          ]),
          crit('body', 'Developed paragraph', 'Explains and gives an example.', 40, [
            K.any('explain', ['because', 'since', 'as a result', 'this means', 'therefore'], 'You explained your point.', 'Explain with because or as a result.'),
            K.any('example', ['for example', 'for instance', 'such as'], 'You gave an example.', 'Add an example with for example.'),
          ]),
          crit('structure', 'Linking', 'Uses cohesive language.', 15, [
            K.any('link', ['however', 'on the other hand', 'while', 'although', 'in addition', 'supporters'], 'You used linking language.', 'Use linking words such as while, although or in addition.'),
          ]),
          crit('length', 'Length', 'Writes at least 100 words.', 15, [
            K.words('len', 100, 'Your writing has enough development.', 'Add more detail to reach about 120 words.'),
          ]),
        ] },
      }),
    ],
  },
};
