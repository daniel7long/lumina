import { mc, tf } from '../builder.js';

export default {
  summary: 'Some Task 1 questions show a process or a map instead of numbers. Learn the language of sequence, passive voice, location and change.',
  modules: {
    5: {
      summary: 'Describing a process.',
      sessions: [{
        t: 'Stages, passive voice and sequencing',
        s: 'Write an overview of a process and describe each stage.',
        md: `
## What a process diagram shows
A process diagram shows **how something is made or how something works**, in **stages**. It may be a **cycle** (no start or end) or a **linear** process (start to finish).

## Structure
1. **Introduction:** paraphrase the title (*The diagram shows how bricks are made.*).
2. **Overview:** say **how many stages** there are and what the **start and end** are.
3. **Detail:** describe each stage **in order**, in two paragraphs.

## Original process: brick making
Stages: **1** Clay is dug from a quarry. **2** It is crushed and mixed with water. **3** The mixture is shaped in moulds. **4** The bricks are dried for two days. **5** They are fired in a kiln at about 1,000°C. **6** They are cooled and packed for delivery.

## Model answer (about 160 words)
> The diagram illustrates how bricks are produced from clay.
>
> Overall, the process has six stages, which take place in a fixed order, beginning with the extraction of raw clay and ending with the delivery of packed bricks. The first three stages prepare and shape the clay, while the last three harden the bricks and make them ready for delivery. Only the drying and firing stages have a specified time or temperature. At each stage, the material changes form, from raw clay to finished bricks.
>
> At the start of the process, clay is dug from a quarry. It is then crushed and mixed with water to form a soft mixture. In the third stage, this mixture is shaped in moulds to form individual bricks.
>
> Next, the moulded bricks are dried for two days. After that, they are fired in a kiln at a temperature of approximately 1,000°C. Finally, the bricks are cooled and packed so that they can be delivered.

## Passive voice
Use the **passive** when the **process**, not the person, is important.
- Active: *Workers dig the clay.*
- Passive: *The clay is dug from a quarry.*
- Form: **is/are + past participle** (present simple passive).

## Sequence language
| Function | Language |
| --- | --- |
| Start | First, To begin with, The process begins with |
| Next | Then, Next, After that, Subsequently |
| Two things at once | At the same time, Meanwhile |
| End | Finally, The final stage is |
| Result or purpose | so that, in order to, which makes |

## Tips
- Use **present simple** (no time reference).
- Do not **copy** labels word for word; use **synonyms** (*dig → extract*).
- Include **every stage**, in the correct order.
- Do not add **opinions or reasons** not in the diagram.
`,
        q: [
          mc('Which sentence correctly uses the passive for a process?', 'The clay is crushed and mixed with water.', 'Is plus the past participle forms the passive.', [
            ['The clay crushes and mixes with water.', 'This is active and changes the meaning.'],
            ['The clay is crush and mixed with water.', 'The participle crushed is needed.'],
            ['The clay crushed and mix with water.', 'The verb forms are incorrect.'],
          ]),
          mc('What should the overview of a process mention?', 'The number of stages and the start and end', 'These give the main picture.', [
            ['Every detail of every stage', 'The details come later.'],
            ['Your opinion of the process', 'Task 1 does not need opinions.'],
            ['The history of the product', 'The diagram does not provide this.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Describing maps and changes.',
      sessions: [{
        t: 'Location, change and comparison over time',
        s: 'Compare two maps of the same place.',
        md: `
## What a map question shows
You may see **two maps** of the same place at **different times** (for example, a village in 1995 and today), or a **plan** and a **proposed plan**. You describe **what changed, what stayed the same and where**.

## Structure
1. **Introduction:** paraphrase (*The maps show changes to Millbrook village between 1995 and 2020.*).
2. **Overview:** the **main changes** (for example, the village **became more developed**, farmland was replaced by housing).
3. **Detail:** describe changes **by area** (north, centre, south), **grouped logically**.

## Original description of two maps
| Feature | 1995 | 2020 |
| --- | --- | --- |
| North of the village | farmland | housing estate |
| Centre | a small shop and a post office | a supermarket in place of the shop; post office unchanged |
| East | a river with a footbridge | the river with a road bridge replacing the footbridge |
| South | woodland | a car park and a sports centre |

## Model paragraph
> The maps show how the village of Millbrook changed between 1995 and 2020. Overall, the village became much more developed, with farmland and woodland replaced by housing and leisure facilities.
>
> In the north, the farmland was replaced by a housing estate. In the centre, the small shop was demolished and a supermarket was built in its place, while the post office remained. In the east, the footbridge over the river was replaced by a road bridge. In the south, the woodland was cleared to make way for a car park and a sports centre.

## Language of change
- **Replace:** *was replaced by, was converted into, was knocked down and replaced with*
- **Add:** *was built, was constructed, was added, was opened*
- **Remove:** *was demolished, was cleared, was removed, disappeared*
- **Stay the same:** *remained, stayed, was unchanged*
- **Move:** *was relocated, moved to*

## Language of location
| Language | Meaning |
| --- | --- |
| in the north / centre / south | position on the map |
| to the east of | further east |
| next to / beside | adjacent |
| opposite | across from |
| between A and B | in the middle |
| along the river | following a line |

## Tenses
- Two past years: **past simple passive** (*was built*).
- Past and future: **will be built**.
- A plan for the future: **will / is going to**.
`,
        q: [
          mc('Which sentence describes a replacement correctly?', 'The shop was demolished and a supermarket was built in its place.', 'It uses passive past forms for the change.', [
            ['The shop demolishes and a supermarket builds.', 'The tenses and voice are wrong.'],
            ['The shop is demolish and supermarket build.', 'The verb forms are incorrect.'],
            ['The shop will be demolished in 1995.', 'The tense does not match the past.'],
          ]),
          mc('Which is the best overview for the Millbrook maps?', 'The village became more developed, with farmland and woodland replaced by housing and leisure facilities', 'It states the main change.', [
            ['There is a river in the east', 'It is a detail and does not show the change.'],
            ['The post office is in the centre', 'It is a detail.'],
            ['Villages are important places', 'It is an opinion, not data.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Task 1: Processes and Maps',
    tasks: [
      mc('Which tense is normally used to describe a process with no time reference?', 'Present simple', 'The process is a general fact.', [
        ['Past simple', 'This would describe a finished past action.'],
        ['Future perfect', 'This is not appropriate.'],
        ['Past continuous', 'This is not appropriate.'],
      ]),
      mc('Which word best signals the final stage of a process?', 'Finally', 'It marks the last step.', [
        ['First', 'It marks the first step.'],
        ['Meanwhile', 'It marks a simultaneous step.'],
        ['Next', 'It marks a following step.'],
      ]),
      mc('Which sentence correctly uses the passive?', 'The bricks are dried for two days.', 'Are plus the past participle forms the passive.', [
        ['The bricks dry for two days by workers.', 'This changes the meaning.'],
        ['The bricks are drying for two days.', 'This is continuous, not the usual passive.'],
        ['The bricks are dry for two days.', 'This describes a state and not a process.'],
      ]),
      mc('Use the Millbrook table. What replaced the farmland in the north?', 'A housing estate', 'The table shows housing in 2020.', [
        ['A supermarket', 'The supermarket is in the centre.'],
        ['A sports centre', 'The sports centre is in the south.'],
        ['A car park', 'The car park is in the south.'],
      ]),
      mc('Use the Millbrook table. What stayed the same in the centre?', 'The post office', 'The table says the post office was unchanged.', [
        ['The shop', 'The shop was replaced.'],
        ['The footbridge', 'The footbridge was replaced.'],
        ['The woodland', 'The woodland was cleared.'],
      ]),
      mc('Which phrase means the same as “was knocked down”?', 'was demolished', 'Demolished means destroyed to clear the site.', [
        ['was constructed', 'It means built.'],
        ['was opened', 'It means made available.'],
        ['was relocated', 'It means moved.'],
      ]),
      tf('In a process description, you should give your opinion about whether the process is efficient.', false, 'Task 1 describes the information and does not add opinions, so the statement is false.', 'Opinions are not needed in Task 1. The statement is false.'),
    ],
  },
};
