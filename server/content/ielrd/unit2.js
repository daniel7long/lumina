import { mc, tf } from '../builder.js';

export default {
  summary: 'True/False/Not Given and Yes/No/Not Given are the most debated IELTS question types. Learn exactly what each answer means and how to decide between them.',
  modules: {
    3: {
      summary: 'True, False, Not Given.',
      sessions: [{
        t: 'Facts in the text: True, False or Not Given',
        s: 'The three answers, with a worked passage.',
        md: `
## What the task tests
In **identifying information**, you decide whether a statement agrees with the **information** in the text.
- **True:** the statement **agrees** with the text.
- **False:** the statement **contradicts** the text.
- **Not Given:** the text **does not say**, so you cannot decide.

Use **only the text**. Do not use your own knowledge.

## Original passage
> **The Return of the Urban Fox**
> Foxes began to appear regularly in British cities in the 1930s, when suburban housing spread into the countryside. Surveys suggest that today there are about 150,000 foxes living in urban areas, although this estimate is uncertain because foxes are hard to count. Urban foxes eat a wide range of food, including insects, fruit and food left in rubbish bins. Contrary to a common belief, they rarely attack pets; most reported attacks involve cats that were already ill. Some residents welcome the animals, while others complain about noise at night.

## Worked statements
1. *Foxes first appeared in British cities after suburban housing expanded.* → **True.** The text links their arrival to suburban housing in the 1930s.
2. *The number of urban foxes is known exactly.* → **False.** The text says the estimate is uncertain.
3. *Urban foxes eat only food from bins.* → **False.** The text says they eat a wide range of food. The word **only** contradicts it.
4. *Most urban residents dislike foxes.* → **Not Given.** The text says some welcome them and others complain, but gives no proportion.
5. *Foxes live longer in cities than in the countryside.* → **Not Given.** Lifespan is not mentioned.

## How to decide
1. Find the part of the text about the **same topic**.
2. Read it closely. Does it **say** the same thing (True), the **opposite** (False), or is the point **missing** (Not Given)?
3. Watch **qualifiers**: *all, only, never, always, most, some, rarely, can, may.* A single word can make a statement False or Not Given.

## Common traps
- **Using general knowledge** (the statement is true in life but not in the text).
- **Mixing up False and Not Given:** False needs a **direct contradiction**.
- **Partly matching statements:** if one part is missing, check whether the missing part is contradicted (False) or just absent (Not Given).
`,
        q: [
          mc('The text says: “Most reported attacks involve cats that were already ill.” Statement: “Foxes frequently attack healthy pets.” What is the answer?', 'False', 'The text says foxes rarely attack pets and most attacks involve ill cats, which contradicts the claim.', [
            ['True', 'The text contradicts the statement.'],
            ['Not Given', 'The text gives direct information about this.'],
          ]),
          mc('Statement: “Foxes are more common in London than in Manchester.” The passage does not compare cities. What is the answer?', 'Not Given', 'The text does not compare cities.', [
            ['True', 'The text does not support the statement.'],
            ['False', 'The text does not contradict it; it simply does not say.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Yes, No, Not Given.',
      sessions: [{
        t: 'Views and claims: Yes, No or Not Given',
        s: 'The writer’s opinion, not just the facts.',
        md: `
## What the task tests
In **identifying the writer’s views or claims**, you decide whether a statement agrees with the **writer’s opinion**.
- **Yes:** the statement **agrees** with the writer’s view.
- **No:** the statement **contradicts** the writer’s view.
- **Not Given:** it is **impossible to say** what the writer thinks.

The difference from True/False/Not Given: you are judging the **writer’s opinion or claim**, not simple facts. Writers show opinion with phrases such as *I believe, it seems clear that, unfortunately, surprisingly, should, it is doubtful that*.

## Original passage
> **Should Cities Ban Cars from Centres?**
> Several European cities have closed their centres to private cars, and supporters claim the changes reduce pollution. I find this argument convincing, since studies in the cities concerned show lower levels of traffic fumes. However, shop owners often worry that customers will stay away. It is too early to tell whether these fears are justified, although early data from two cities are encouraging. What is certain is that any ban must be accompanied by better public transport; otherwise, residents without cars will suffer.

## Worked statements
1. *The writer finds the pollution argument for car bans persuasive.* → **Yes.** “I find this argument convincing.”
2. *The writer is sure that shop owners’ fears are justified.* → **No.** The writer says it is too early to tell, so the claim of certainty contradicts the writer’s view.
3. *The writer thinks public transport must improve if cars are banned.* → **Yes.** “Any ban must be accompanied by better public transport.”
4. *The writer thinks car bans will become common across Europe.* → **Not Given.** No prediction is made.

## Tips
- Separate **the writer’s view** from **other people’s views** in the text (“supporters claim”, “shop owners worry”).
- A writer who reports someone else’s claim is not necessarily agreeing.
- If the writer is **uncertain**, a statement claiming certainty is usually **No**.
- If the writer does not address the issue, the answer is **Not Given**.
`,
        q: [
          mc('The writer says: “It is too early to tell whether these fears are justified.” Statement: “The writer is certain that shop owners’ fears are justified.” What is the answer?', 'No', 'The writer is not certain, so the statement contradicts the writer’s view.', [
            ['Yes', 'The writer says it is too early to tell.'],
            ['Not Given', 'The writer’s uncertainty directly contradicts the claim of certainty.'],
          ]),
          mc('Which question type asks about the writer’s opinion rather than facts?', 'Yes/No/Not Given', 'It tests the writer’s views or claims.', [
            ['True/False/Not Given', 'This tests information and facts.'],
            ['Matching headings', 'This tests main ideas of paragraphs.'],
            ['Diagram labelling', 'This tests details of a diagram.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Identifying Information and Views',
    tasks: [
      mc('Use the fox passage. Statement: “Foxes started to appear in British cities in the 1930s.” What is the answer?', 'True', 'The text says foxes began to appear regularly in the 1930s.', [
        ['False', 'The text agrees with the statement.'],
        ['Not Given', 'The text gives this information.'],
      ]),
      mc('Use the fox passage. Statement: “Urban foxes only eat food from bins.” What is the answer?', 'False', 'They eat insects, fruit and bin food, so only contradicts the text.', [
        ['True', 'The text says they eat a wide range of food.'],
        ['Not Given', 'The text gives information about their diet.'],
      ]),
      mc('Use the fox passage. Statement: “Foxes are protected by law in British cities.” What is the answer?', 'Not Given', 'Legal protection is not mentioned.', [
        ['True', 'The text does not mention protection.'],
        ['False', 'The text does not contradict it.'],
      ]),
      mc('Use the car-ban passage. Statement: “The writer believes pollution has fallen in cities that banned cars.” What is the answer?', 'Yes', 'The writer finds convincing the studies showing lower traffic fumes.', [
        ['No', 'The writer agrees with this view.'],
        ['Not Given', 'The writer’s view is stated.'],
      ]),
      mc('Use the car-ban passage. Statement: “The writer predicts that all European cities will ban cars.” What is the answer?', 'Not Given', 'The writer makes no prediction like this.', [
        ['Yes', 'No such prediction appears.'],
        ['No', 'The writer does not disagree; the topic is not addressed.'],
      ]),
      mc('Which word in a statement most often signals that it may be False?', 'only', 'An absolute word like only is easily contradicted.', [
        ['some', 'Some is a weak claim and is often True.'],
        ['may', 'May is a weak claim and is often True.'],
        ['often', 'Often is a weak claim and is often True.'],
      ]),
      tf('For True/False/Not Given, you may use your own general knowledge to decide when the text is unclear.', false, 'You must use only the text, so the statement is false.', 'Only the information in the text counts. The statement is false.'),
    ],
  },
};
