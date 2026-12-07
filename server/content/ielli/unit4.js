import { mc, tf } from '../builder.js';

export default {
  summary: 'Part 4 is a lecture with no break and no pause between questions. Learn to follow its structure and complete notes, flow charts and tables.',
  modules: {
    7: {
      summary: 'Following a lecture.',
      sessions: [{
        t: 'One speaker, one academic subject',
        s: 'Structure, signposts and note completion.',
        md: `
## What Part 4 sounds like
IELTS describes Part 4 as **a monologue on an academic subject**. It is the **hardest part** for many test takers because there is **one speaker**, the language is **academic**, and the questions (often note, table or summary completion) follow the recording **without a conversation to help you**.

## Practice script E (read aloud once)
> Today I’d like to talk about the urban heat island effect. In simple terms, this is the tendency of city centres to be warmer than the surrounding countryside. There are three main causes. The first is the materials used in construction. Asphalt and concrete absorb heat during the day and release it slowly at night. The second cause is a lack of vegetation. Trees and grass cool the air through a process called evapotranspiration, but in dense city centres there is very little greenery. The third cause is human activity: vehicles, air conditioning and industry all produce waste heat. As a result, the temperature difference can reach up to five degrees Celsius at night. Cities are now responding in several ways. Some have introduced green roofs, while others paint roofs white to reflect sunlight.

### Notes completion (ONE WORD AND/OR A NUMBER)
- Urban heat island: city centres are **warmer** than countryside
- Cause 1: **construction** materials absorb heat
- Cause 2: lack of **vegetation**
- Cause 3: waste heat from vehicles, air conditioning and **industry**
- Night temperature difference: up to **5** °C
- Response: green roofs or **white** roofs

## Structure signposts
| Signpost | What to expect |
| --- | --- |
| Today I’d like to talk about… | topic |
| There are three main causes | a list: listen for first, second, third |
| The first is… | item 1 |
| As a result | consequence |
| Cities are now responding… | solutions |

## Strategy
1. In the **preparation time**, read the notes and **predict** the type of answer in each gap.
2. Follow the **headings** of the notes as the lecture moves.
3. Write **only the missing word**.
4. Be careful with **similar words** (*absorb* / *reflect*; *increase* / *decrease*).
5. If you miss one, **move on**.

## Vocabulary
Lectures often include **technical terms**, which are usually **repeated or explained**. Write them as heard and check spelling.
`,
        q: [
          mc('In script E, which three causes are given for the urban heat island effect?', 'Construction materials, lack of vegetation and human activity', 'The speaker lists these three causes.', [
            ['Rainfall, wind and sunlight', 'These are not listed as causes.'],
            ['Tall buildings, traffic noise and pollution', 'These are not the listed causes.'],
            ['Concrete, asphalt and glass', 'These are materials, not the three listed causes.'],
          ]),
          mc('In script E, how large can the night temperature difference be?', 'Up to five degrees Celsius', 'The speaker says up to five degrees Celsius.', [
            ['Up to fifteen degrees', 'This is not mentioned.'],
            ['Up to fifty degrees', 'This is not mentioned.'],
            ['Up to one degree', 'This is not mentioned.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Note completion and flow charts.',
      sessions: [{
        t: 'Processes, flow charts and tables',
        s: 'Predict word type and follow a sequence.',
        md: `
## Flow charts
A flow chart shows **steps in order**. The recording describes the **process**, and you complete gaps in the chart.

## Practice script F (read aloud once)
> Let me explain how a paper recycling plant works. First, waste paper is collected and delivered to the plant, where it is sorted to remove plastic and metal. Next, the paper is mixed with water in a large tank called a pulper, which breaks it down into a soft mixture. After that, the mixture is screened to remove small pieces of dirt. In the following stage, ink is removed from the fibres by adding air bubbles, which carry the ink to the surface. Finally, the clean fibres are pressed and dried into new sheets of paper.

### Flow chart (ONE WORD ONLY)
1. Collect and **sort** waste paper
2. Mix with water in a **pulper**
3. **Screen** the mixture to remove dirt
4. Remove **ink** using air bubbles
5. Press and **dry** the fibres

## Sequence language
| Language | Meaning |
| --- | --- |
| first / to begin with | step 1 |
| next / then / after that | following steps |
| in the following stage | next step |
| finally / lastly | final step |
| before / after / once | order |

## Predicting word type
- A gap after *a* or *the*: a **noun**.
- A gap after *to*: a **verb**.
- A gap in a table: the **type** shown by the column heading.

## Numbers and technical words
- Write numbers as **digits** where possible: *5°C*, *1998*.
- Check the **unit** (*per cent, degrees, metres*).
- Spell technical terms carefully: **evapotranspiration, pulper, vegetation**.

## Spelling counts
A correct idea with a **wrong spelling** is marked **wrong**. Common mistakes: *enviroment, goverment, accomodation, neccessary.*
`,
        q: [
          mc('In script F, what happens right after the paper is mixed with water in the pulper?', 'The mixture is screened to remove dirt', 'The speaker says that after that, the mixture is screened.', [
            ['Ink is removed with air bubbles', 'This comes later.'],
            ['The paper is pressed and dried', 'This is the final step.'],
            ['The paper is sorted', 'This is an earlier step.'],
          ]),
          mc('Which word is spelled correctly?', 'environment', 'The standard spelling is environment.', [
            ['enviroment', 'The letter n is missing.'],
            ['envirnoment', 'The letters are in the wrong order.'],
            ['enviornment', 'The letters are in the wrong order.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Part 4',
    tasks: [
      mc('Use script E. What do trees and grass do to cool the air?', 'Evapotranspiration', 'The speaker names the process evapotranspiration.', [
        ['Absorb asphalt', 'This does not make sense.'],
        ['Produce waste heat', 'This is a human cause.'],
        ['Reflect sunlight with white paint', 'This is a human response.'],
      ]),
      mc('Use script E. What do some cities paint white?', 'Roofs', 'The speaker says some cities paint roofs white.', [
        ['Roads', 'Roads are not mentioned.'],
        ['Cars', 'Cars are not mentioned.'],
        ['Parks', 'Parks are not mentioned.'],
      ]),
      mc('Use script F. What is the first step?', 'Collecting and sorting waste paper', 'The speaker says first waste paper is collected and sorted.', [
        ['Removing ink', 'This is a later step.'],
        ['Pressing and drying', 'This is the final step.'],
        ['Screening', 'This is a middle step.'],
      ]),
      mc('Use script F. What carries ink to the surface?', 'Air bubbles', 'The speaker says air bubbles carry the ink.', [
        ['Water', 'Water mixes with the paper.'],
        ['Heat', 'Heat is not mentioned.'],
        ['Metal', 'Metal is removed earlier.'],
      ]),
      mc('Which word best signals the last step of a process?', 'finally', 'Finally marks the last step.', [
        ['first', 'This marks the first step.'],
        ['next', 'This marks a following step.'],
        ['meanwhile', 'This marks something happening at the same time.'],
      ]),
      mc('A gap in notes follows “a”. What word type do you expect?', 'A noun or adjective', 'After a, a noun phrase follows.', [
        ['A verb', 'A verb does not usually follow a.'],
        ['A preposition', 'A preposition does not usually follow a.'],
        ['An adverb', 'An adverb does not usually follow a.'],
      ]),
      tf('A correct answer with a spelling mistake still receives the mark.', false, 'Spelling counts in IELTS Listening, so the statement is false.', 'A spelling mistake makes the answer wrong. The statement is false.'),
    ],
  },
};
