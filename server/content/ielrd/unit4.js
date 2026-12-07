import { mc, tf } from '../builder.js';

export default {
  summary: 'Completion tasks ask you to fill gaps using words from the text. Learn to follow the word limit, predict the word type and copy accurately.',
  modules: {
    7: {
      summary: 'Sentence, summary, note and table completion.',
      sessions: [{
        t: 'Fill the gap with words from the text',
        s: 'Word limits, word type prediction and spelling.',
        md: `
## The task family
IELTS lists several completion types: **sentence completion**, **summary, note, table or flow-chart completion**. In all of them you write **words taken from the text** into gaps.

## Read the word limit
The instructions say, for example, **NO MORE THAN TWO WORDS** or **ONE WORD ONLY**, sometimes **AND/OR A NUMBER**. Writing more than the limit makes the answer **wrong**, even if the idea is correct.
- A **number** can usually be written as digits or words.
- A **hyphenated word** (such as *long-term*) counts as **one word**.
- Copy words **exactly as they appear** in the text, with correct spelling.

## Predict the word type
Look at the grammar around the gap.
- After *a* or *the*: a **noun** or adjective + noun.
- After *is/was*: an **adjective** or **noun** or a **participle**.
- After *to*: a **verb**.
- *The ____ of the project*: a **noun**.
- A gap in a table cell: a **number**, **name** or **short noun phrase** that fits the column heading.

## Original passage and sentence completion
> The first public library in the town opened in 1887 and was funded by a local merchant. At first it held only 2,000 books, but donations quickly increased the collection. By 1910, its opening hours had been extended to include evenings, which made it popular with factory workers.

**Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.**
1. The library was paid for by a local ________. → **merchant**
2. The library originally had ________ books. → **2,000** (or *2000*)
3. Evening opening made the library popular with ________. → **factory workers** (two words)

## Summary completion
A summary paraphrases a **section of the text**. Find the section first, then match each gap with the text. Some summaries come with a **word list**: choose the best word from the list.

## Flow charts and tables
- **Flow chart:** steps in order. Find the process in the text.
- **Table:** the column and row headings tell you what type of information is needed.

## Traps
- **Using words that fit the meaning but are not in the text.**
- **Exceeding the word limit** (for example, *a local merchant* when only one word is allowed).
- **Wrong grammar** (singular instead of plural).
`,
        q: [
          mc('The instruction says NO MORE THAN TWO WORDS. The text says “a local merchant.” Which answer is correct for the gap “paid for by a ____”?', 'merchant', 'The article a is already in the sentence, and one word is enough.', [
            ['a local merchant', 'It repeats a and adds extra words.'],
            ['the local merchant owner', 'It is not in the text and may exceed the limit.'],
            ['merchants', 'The sentence needs a singular noun after a.'],
          ]),
          mc('How is a hyphenated word such as “long-term” counted under IELTS word limits?', 'As one word', 'IELTS counts hyphenated words as one word.', [
            ['As two words', 'It is counted as one.'],
            ['As three words', 'It is counted as one.'],
            ['It is not allowed', 'It is allowed.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Diagram labels and short answers.',
      sessions: [{
        t: 'Labels and brief responses',
        s: 'Diagram label completion and short-answer questions.',
        md: `
## Diagram label completion
You label parts of a **diagram, process or machine** using words from the text. The text describes the diagram in words, so you must **match the description with the labelled part**.

### Original description
> A solar water heater consists of a flat panel on the roof and a storage tank inside the house. Cold water enters the tank from the bottom and flows to the panel through a narrow pipe. Inside the panel, a dark metal plate absorbs sunlight and warms the water, which then rises back to the top of the tank.

If a diagram has a label “?” at the part that absorbs sunlight, the answer is **dark metal plate**.

### Tips
- Look at the **diagram first**: what is it, and which parts are labelled?
- Follow the **order of the text** to find each label.
- Use **direction words**: *above, below, inside, next to, enters, flows to, leaves*.
- Check the **word limit**.

## Short-answer questions
You answer a **question** with a few words from the text, within the **word limit**.

### Example
> **Question:** What do the leaves of urban trees absorb? (ONE WORD ONLY)
> **Text:** *Their leaves absorb dust.* → **dust**

### Tips
- Identify the **question word** (*who, what, where, when, how many*).
- Decide the **kind of answer**: a person, thing, place, time or number.
- Scan for **keywords**, then read closely.
- Spell correctly.

## Reminders
- No answer is penalized for being wrong, so **always answer**.
- If you are short of time, **guess** for completion types using the grammar of the gap.
`,
        q: [
          mc('In the solar heater description, which part absorbs sunlight?', 'The dark metal plate', 'The text says a dark metal plate absorbs sunlight.', [
            ['The storage tank', 'The tank stores water.'],
            ['The narrow pipe', 'The pipe carries water.'],
            ['The roof', 'The roof carries the panel; the plate absorbs sunlight.'],
          ]),
          mc('What should you do first in a diagram label completion task?', 'Look at the diagram to see what it shows and which parts are labelled', 'This helps you find the matching description.', [
            ['Read the answer in the last paragraph', 'The answer may be anywhere in the description.'],
            ['Write words that fit your own knowledge', 'You must use the text.'],
            ['Ignore the word limit', 'Exceeding the limit makes answers wrong.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Completion Tasks',
    tasks: [
      mc('Use the library passage. The library opened in ____ (ONE NUMBER).', '1887', 'The text says it opened in 1887.', [
        ['1910', 'This is when opening hours were extended.'],
        ['2,000', 'This is the number of books.'],
        ['1788', 'This is not in the text.'],
      ]),
      mc('Use the library passage. Evening opening made the library popular with ____ (NO MORE THAN TWO WORDS).', 'factory workers', 'The text says it was popular with factory workers.', [
        ['workers in factories evenings', 'It exceeds the limit and is not in the text.'],
        ['local merchants', 'The merchant funded the library.'],
        ['donations', 'This is not who it was popular with.'],
      ]),
      mc('A gap follows “to”: “The team plans to ____ the experiment next year.” What word type is needed?', 'A verb', 'After to (infinitive), a verb is needed.', [
        ['A noun', 'A noun does not fit after to in this pattern.'],
        ['An adjective', 'An adjective does not fit after to in this pattern.'],
        ['An adverb', 'An adverb does not fit after to in this pattern.'],
      ]),
      mc('The limit is ONE WORD ONLY. Which answer follows the rules?', 'dust', 'It is one word from the text.', [
        ['fine dust', 'It is two words.'],
        ['the dust', 'It is two words.'],
        ['dust and dirt', 'It is three words.'],
      ]),
      mc('Which answer is most likely wrong in a completion task?', 'A word that fits the meaning but is not in the text', 'Answers must come from the text.', [
        ['A word copied exactly from the relevant sentence', 'This is typically correct.'],
        ['A word that fits the grammar and meaning and is in the text', 'This is typically correct.'],
        ['A number written as in the text', 'This is typically correct.'],
      ]),
      mc('In a table completion task, what helps you decide what kind of information is missing?', 'The column and row headings', 'They show the category of information.', [
        ['The colour of the table', 'Colour does not help.'],
        ['The length of the text', 'Length does not help.'],
        ['The page number', 'This does not help.'],
      ]),
      tf('In IELTS completion tasks, you may add extra words if the meaning is correct.', false, 'Exceeding the word limit makes the answer wrong, so the statement is false.', 'Extra words break the word limit, so the statement is false.'),
    ],
  },
};
