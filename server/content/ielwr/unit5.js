import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Finish with development, cohesion and editing, then plan your time and your weekly practice.',
  modules: {
    9: {
      summary: 'Developing ideas and cohesion.',
      sessions: [{
        t: 'Support, link and vary your language',
        s: 'Explain ideas, avoid mechanical linking and widen vocabulary.',
        md: `
## Develop, do not list
A body paragraph is stronger when each idea is **explained and supported**.

**Weak:** *Free education is good. It is fair. Many people like it.*
**Stronger:** *Free education is fair because it removes financial barriers. For instance, a talented student from a low-income family can study medicine without years of debt.*

## Ways to develop an idea
- **Reason:** *because, since, as*
- **Result:** *as a result, therefore, so, which means that*
- **Example:** *for example, for instance, such as*
- **Contrast:** *however, although, whereas*
- **Condition:** *if, unless, provided that*
- **Evidence:** *studies show, research suggests* (do not invent exact statistics)

## Cohesion
Coherence and cohesion are about **logical order** and **clear links**.
- **Reference:** *this, these, such, the latter.*
- **Substitution:** use pronouns and synonyms to avoid repetition.
- **Linkers:** use **accurately** and **not in every sentence**.
- **Paragraphing:** one main idea per paragraph.

### Mechanical linking (avoid)
*Firstly, … Secondly, … Thirdly, … In addition, … Moreover, … Furthermore, …* in every sentence sounds artificial and lowers the score if it replaces logic.

## Vocabulary range
Replace repeated or vague words:
| Instead of | Try |
| --- | --- |
| good | beneficial, valuable, effective |
| bad | harmful, damaging, detrimental |
| big | substantial, considerable |
| think | argue, believe, maintain |
| important | essential, significant, crucial |
| a lot of | numerous, a great deal of |

Use words you **know how to use**. A wrong collocation is worse than a simple word.

## Grammar range
Include **complex sentences**, **conditionals**, **relative clauses** and **passive** where natural. Accuracy matters: error-free simple sentences can be better than faulty complex ones.

### Example
*If governments invested more in public transport, fewer people, who currently rely on cars, would contribute to traffic congestion.*
`,
        q: [
          mc('Which version develops the idea better?', 'Free education is fair because it removes financial barriers; for instance, a talented student from a low-income family can study without years of debt.', 'It gives a reason and an example.', [
            ['Free education is good. It is fair. Many people like it.', 'It lists statements without explanation.'],
            ['Free education.', 'It is not a sentence.'],
            ['Education, fair, good, people.', 'It is a list of words.'],
          ]),
          mc('Why can using “Moreover” and “Furthermore” in every sentence lower your score?', 'It sounds mechanical and may replace logical links', 'Coherence needs natural, logical linking.', [
            ['These words are not allowed', 'They are allowed.'],
            ['They are informal', 'They are formal.'],
            ['They make the essay too long', 'The problem is mechanical use.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Editing, timing and practice plan.',
      sessions: [{
        t: 'Time plan, checklist and weekly routine',
        s: 'Use all 60 minutes well.',
        md: `
## Time plan (60 minutes)
| Time | Task 1 | Task 2 |
| --- | --- | --- |
| Planning | 2 minutes | 5 minutes |
| Writing | 15 minutes | 30 minutes |
| Checking | 3 minutes | 5 minutes |
| **Total** | **20 minutes** | **40 minutes** |

If you start with Task 2, make sure you still have enough time for Task 1. Task 2 carries more weight, but Task 1 still counts.

## Checklist: Task 1
- Introduction paraphrases the question.
- **Overview** present.
- Key figures are **accurate** and **compared**.
- **Tenses** match the years.
- At least **150 words**.

## Checklist: Task 2
- All parts of the question answered.
- **Clear position** from the introduction.
- Ideas **explained and supported**.
- Paragraphs **logically ordered**.
- Conclusion restates position.
- At least **250 words**.

## Error log
Keep a table of recurring errors: *article, agreement, tense, spelling, punctuation, collocation.* Review before each practice.

## Weekly routine
| Day | Practice | Time |
| --- | --- | --- |
| 1 | One Task 1 (timed 20 min) | 30 min |
| 2 | One Task 2 plan and introduction | 25 min |
| 3 | One full Task 2 (timed 40 min) | 50 min |
| 4 | Edit Day 3 using the checklist; list top 3 errors | 30 min |
| 5 | Rewrite one paragraph using stronger vocabulary | 25 min |

## Feedback
Ask a teacher or an experienced reader to mark your writing against the **four criteria**. Compare with **model answers** but do not memorise them.

## Typing
IELTS is mostly computer-delivered: practise **typing** and use a word counter in practice, but remember that the test also shows a word count.
`,
        q: [
          mc('How many minutes is the suggested time for Task 2?', '40', 'IELTS suggests about 40 minutes.', [
            ['20', 'This is the suggested time for Task 1.'],
            ['60', 'This is the total test time.'],
            ['10', 'This is too short.'],
          ]),
          mc('What is the best use of an error log?', 'Find recurring errors and check for them in future writing', 'It makes feedback specific.', [
            ['Record only your scores', 'You also need the causes.'],
            ['Memorise model answers', 'It is for analysis, not memorising.'],
            ['Replace practice', 'It supports practice.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Task 2 Development and Review',
    tasks: [
      mc('Which linking word shows a result?', 'Therefore', 'It introduces a consequence.', [
        ['However', 'It shows contrast.'],
        ['For example', 'It introduces an example.'],
        ['Although', 'It shows contrast.'],
      ]),
      mc('Which word is a more precise alternative to “good” in “Exercise is good for health”?', 'beneficial', 'It is more precise.', [
        ['nice', 'It is vague.'],
        ['thing', 'It is vague.'],
        ['okay', 'It is vague.'],
      ]),
      mc('Which sentence has an error in agreement?', 'The number of cars are increasing.', 'The subject number is singular, so the verb should be is.', [
        ['The number of cars is increasing.', 'This is correct.'],
        ['Many cars are increasing in number.', 'This is correct.'],
        ['The cars are increasing.', 'This is correct.'],
      ]),
      mc('In what order does the suggested time plan put the activities for Task 2?', 'Planning, writing, checking', 'This is a logical order.', [
        ['Checking, writing, planning', 'You cannot check before writing.'],
        ['Writing, checking, planning', 'Planning should come first.'],
        ['Planning, checking, writing', 'You cannot check before writing.'],
      ]),
      mc('A student writes only 190 words for Task 2. What is the likely result?', 'It may be penalised for being under length', 'The minimum is 250 words.', [
        ['No effect', 'Under-length answers can be penalised.'],
        ['A higher score for brevity', 'Short answers are not rewarded.'],
        ['Automatic Band 9', 'This is not the case.'],
      ]),
      mc('Which is the best advice about complex sentences?', 'Use complex sentences you can control accurately', 'Accuracy and range are both assessed.', [
        ['Use the longest sentences possible', 'Long sentences can increase errors.'],
        ['Avoid complex sentences completely', 'Range is assessed.'],
        ['Copy complex sentences from a model', 'Writing must be your own and answer the question.'],
      ]),
      wr({
        points: 20,
        prompt: 'Write a body paragraph (about 90–130 words) for this question: “Many people believe that governments should spend more money on public transport than on roads. To what extent do you agree or disagree?” Begin with a clear topic sentence, explain your point and give a specific example.',
        scenario: 'Practise developing one idea fully with explanation and an example.',
        starter: 'One reason why governments should invest more in public transport is that ',
        minWords: 80,
        checklist: ['A clear topic sentence', 'An explanation using because or as a result', 'A specific example', 'Accurate grammar', 'Varied vocabulary'],
        modelAnswer: 'One reason why governments should invest more in public transport is that it reduces traffic congestion and pollution. When a city offers frequent, reliable buses and trains, many commuters choose to leave their cars at home. As a result, there are fewer vehicles on the roads, and journeys become faster for everyone. For example, after one large European city expanded its tram network, the number of cars entering the centre fell noticeably, and air quality improved. In contrast, building more roads often encourages more people to drive, so congestion returns within a few years. Therefore, spending on public transport is a more sustainable use of public money.',
        rubric: { criteria: [
          crit('topic', 'Topic sentence', 'States a clear main idea.', 25, [
            K.any('topic', ['public transport', 'buses', 'trains', 'roads', 'congestion', 'pollution'], 'You focused on the topic.', 'Write a topic sentence about public transport.'),
          ]),
          crit('explain', 'Explanation', 'Explains the idea.', 30, [
            K.any('explain', ['because', 'as a result', 'therefore', 'so ', 'since', 'which means'], 'You explained your idea.', 'Explain with because, as a result or therefore.'),
          ]),
          crit('example', 'Example', 'Gives an example.', 25, [
            K.any('example', ['for example', 'for instance', 'such as', 'in contrast'], 'You gave an example or contrast.', 'Add an example with for example or for instance.'),
          ]),
          crit('length', 'Length', 'Writes at least 80 words.', 20, [
            K.words('len', 80, 'Your paragraph has enough development.', 'Add more detail to reach about 90 words.'),
          ]),
        ] },
      }),
    ],
  },
};
