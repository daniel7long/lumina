import { mc, tf } from '../builder.js';

export default {
  summary: 'Matching tasks test whether you can find where ideas are located and how they connect. Learn the four matching types and the traps in each.',
  modules: {
    5: {
      summary: 'Matching information and features.',
      sessions: [{
        t: 'Which paragraph? Which person?',
        s: 'Matching information and matching features.',
        md: `
## Matching information
You are given statements and must say **which paragraph (A, B, C…)** contains the information. A paragraph may be used **more than once**, and some may not be used, and the questions are **not in text order**.

### Method
1. Read the statement and underline the **key idea**.
2. **Skim each paragraph** for that idea (do not scan for exact words: expect paraphrase).
3. Confirm by reading the paragraph closely.
4. Work on **easier statements first**; later paragraphs have fewer remaining possibilities.

### Original passage (shortened)
> **A.** Bees communicate the location of food through a movement known as the waggle dance, in which the angle of the dance shows direction.
> **B.** Researchers once doubted that insects could pass on such information, until experiments in the 1940s showed that other bees found food sources far more quickly after a dance.
> **C.** Recent studies suggest that dances may also reveal how good a food source is, since richer sources produce more energetic dances.

- *a reference to a past scepticism among scientists* → **B** (“once doubted”)
- *a description of how direction is shown* → **A**
- *a suggestion that the dance carries information about quality* → **C**

## Matching features
You match **statements** to a list of **features**, such as people, places, dates or theories. Options (A, B, C…) **may be used more than once**.

### Method
1. Read the list of features first and **underline them in the text**.
2. For each statement, find **who or what** said or did it.
3. Beware of **opinions reported about other people**.

### Example
**Researchers:** A = Dr Kim, B = Dr Lopez, C = Dr Osei
- *warns that the results may not apply to other countries* → find the sentence with a warning, and see which researcher it belongs to.

## Traps
- A paragraph **mentions** a topic but does not **contain the specific information**.
- Reading a **name** and assuming the statement is about that person; check that the **opinion belongs** to that person.
`,
        q: [
          mc('In the bee passage, which paragraph refers to a past scepticism among scientists?', 'B', 'Paragraph B says researchers once doubted it.', [
            ['A', 'Paragraph A describes the dance and direction.'],
            ['C', 'Paragraph C describes recent studies on quality.'],
          ]),
          mc('In matching features, how often may an option such as “Dr Kim” be used?', 'More than once', 'The instructions usually allow options to be used more than once.', [
            ['Only once', 'Options often can be used more than once.'],
            ['Exactly twice', 'There is no fixed number.'],
            ['Never', 'The options are the answers.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Matching headings and sentence endings.',
      sessions: [{
        t: 'Main ideas and grammatical fit',
        s: 'Headings for paragraphs and endings for sentences.',
        md: `
## Matching headings
You match a **heading** to each **paragraph** (or section). There are **more headings than paragraphs**, so some headings are not used.

### Method
1. Read the **headings first**; note what is different about each.
2. Read each paragraph and ask: **What is the main idea?** The first and last sentences often help.
3. Choose the heading that covers the **whole paragraph**, not one detail.
4. **Cross out** headings you use.

### Original paragraph
> Many cities have begun to plant trees on rooftops and along roads. The trees provide shade, which lowers temperatures in summer, and their leaves absorb dust. Planners also note that residents tend to spend more time outdoors in greener neighbourhoods.

- **Good heading:** *Benefits of urban trees.*
- **Too narrow:** *Dust and leaves* (one detail).
- **Wrong focus:** *The cost of planting trees* (not discussed).

## Matching sentence endings
You are given the **first half** of sentences and a list of possible **endings**. Choose the ending that completes each sentence **correctly in meaning and grammar**. There are more endings than sentences.

### Method
1. Read each **beginning** and think about what could follow **logically** and **grammatically**.
2. Look in the text for the **idea**, which is paraphrased.
3. Check that the whole sentence **matches the text**, not just part of it.

### Example
- Beginning: *Because the experiment lacked a control group,*
- Endings: **A** *the researchers could not be sure the drug caused the improvement.* **B** *the results were published in a journal.* **C** *the participants were all adults.*
- The best match is **A**: it follows logically and fits the grammar. B and C are true but do not follow from the cause.

## Traps
- A heading containing words from the paragraph but **about a different idea**.
- A heading that is **too general** or **too specific**.
- Endings that are **true in the text** but **do not complete the sentence logically**.
`,
        q: [
          mc('For the rooftop trees paragraph, which heading is best?', 'Benefits of urban trees', 'It covers shade, dust and time spent outdoors.', [
            ['Dust and leaves', 'This covers only one detail.'],
            ['The cost of planting trees', 'Cost is not discussed.'],
            ['A history of roads', 'The paragraph is not about history.'],
          ]),
          mc('In matching headings, how do the numbers of headings and paragraphs usually compare?', 'There are more headings than paragraphs', 'Extra headings are distractors.', [
            ['They are equal', 'Some headings are not used.'],
            ['There are fewer headings', 'There are more headings than paragraphs.'],
            ['There is only one heading', 'There are several headings.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Matching Tasks',
    tasks: [
      mc('In the bee passage, which paragraph says richer food sources produce more energetic dances?', 'C', 'Paragraph C says richer sources produce more energetic dances.', [
        ['A', 'Paragraph A describes direction.'],
        ['B', 'Paragraph B describes early scepticism and experiments.'],
      ]),
      mc('Which is a good first step in matching headings?', 'Read the headings first and note their differences', 'This helps you find the main idea of each paragraph.', [
        ['Read only the last paragraph', 'You need all paragraphs.'],
        ['Match any heading with a word from the paragraph', 'Matching words can be a trap.'],
        ['Skip the headings', 'Headings are the task.'],
      ]),
      mc('Which sentence ending best completes “Although the trial was small,”?', 'the results were promising enough to justify a larger study.', 'It follows the contrast and is grammatical.', [
        ['the study lasted a year, and.', 'It is ungrammatical.'],
        ['because the doctors were tired.', 'It does not logically follow the contrast.'],
        ['so the weather was cold.', 'It does not logically follow.'],
      ]),
      mc('You find a paragraph that mentions the topic of a statement but not the specific idea. What should you do?', 'Keep looking for the paragraph that contains the idea', 'A topic mention alone is not enough.', [
        ['Choose it immediately', 'It may be a trap.'],
        ['Choose a random paragraph', 'This wastes the chance to find the correct paragraph.'],
        ['Skip all matching questions', 'You can still gain marks.'],
      ]),
      mc('Which heading is too narrow for a paragraph that describes the benefits of trees (shade, dust, outdoor time)?', 'Dust and leaves', 'It covers only one detail.', [
        ['Benefits of urban trees', 'It covers the whole paragraph.'],
        ['Why trees help cities', 'It covers the whole paragraph.'],
        ['Advantages of green neighbourhoods', 'It covers the whole paragraph.'],
      ]),
      mc('In matching features, the list is A = Dr Kim, B = Dr Lopez. A statement reports an opinion that Dr Kim attributes to Dr Lopez. Who holds the opinion?', 'Dr Lopez', 'The opinion belongs to Dr Lopez even though Dr Kim reports it.', [
        ['Dr Kim', 'Dr Kim only reports the opinion.'],
        ['Both equally', 'The statement concerns who holds the opinion.'],
        ['Neither', 'The opinion belongs to Dr Lopez.'],
      ]),
      tf('In matching information, a paragraph can be the answer to more than one statement.', true, 'Correct. Paragraphs may be used more than once, unless the instructions say otherwise.', 'Paragraphs can often be used more than once, so the statement is true.'),
    ],
  },
};
