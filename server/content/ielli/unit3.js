import { mc, tf } from '../builder.js';

export default {
  summary: 'Part 3 is an academic discussion between students and often a tutor. Learn to follow opinions, agreement and changes of mind.',
  modules: {
    5: {
      summary: 'Student and tutor discussions.',
      sessions: [{
        t: 'Following two speakers and their views',
        s: 'Multiple choice about attitudes and decisions.',
        md: `
## What Part 3 sounds like
IELTS describes Part 3 as a conversation between **two main speakers** in an **educational or training setting**, such as students with a possible tutor. It is usually **faster** and more **abstract** than Part 1, with opinions, plans and problems. Typical question types: **multiple choice** and **matching**.

## Practice script C (read aloud once, with three voices)
**Tutor:** So, Leila and Marco, how is your project on renewable energy going?
**Leila:** We’ve decided to focus on solar power in schools. Marco wanted to do wind farms, but I think solar is easier to compare because schools already have roofs.
**Marco:** I did think wind was more interesting, but the data is much harder to find, so I agree with Leila now.
**Tutor:** Good. Have you thought about how to collect data?
**Leila:** We’re planning to send a questionnaire to teachers, but I’m worried that not enough will reply.
**Tutor:** That’s a risk. You could also interview the headteacher at two schools, which would give you more detailed information.
**Marco:** That’s a good idea. We’ll do both.
**Tutor:** And remember that your draft is due on the twelfth, not the fifteenth. I made a mistake in the handout.

### Questions
1. **Why did the students choose solar power rather than wind?** → Data is easier to find, and schools already have roofs.
2. **What is Leila worried about?** → Not enough teachers will answer the questionnaire.
3. **What will they do about data collection?** → Do both a questionnaire and interviews.
4. **When is the draft due?** → The twelfth.

## Listening for opinions
- **Agreement:** *I agree, exactly, that’s true.*
- **Disagreement:** *I’m not sure about that, but…, I see what you mean, but…*
- **Change of mind:** *I did think…, but…, At first I thought…, now I think…*
- **Doubt and worry:** *I’m worried that…, I’m not convinced.*
- **Suggestion:** *You could…, Why don’t you…, Have you thought about…?*

## Typical traps
- A speaker mentions an idea, then **rejects it**.
- The **tutor corrects** the earlier information.
- Two speakers hold **different opinions**, so you must know **who** thinks what.
`,
        q: [
          mc('In script C, what does Marco think about wind power at the end?', 'He now agrees to choose solar', 'He says he agrees with Leila now.', [
            ['He still wants wind power', 'He changed his mind.'],
            ['He thinks solar is boring', 'He does not say this.'],
            ['He wants a different project', 'He agrees with solar.'],
          ]),
          mc('In script C, when is the draft due?', 'The twelfth', 'The tutor corrects the date to the twelfth.', [
            ['The fifteenth', 'This was the mistaken date.'],
            ['The second', 'This is not mentioned.'],
            ['The thirtieth', 'This is not mentioned.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Matching and opinions.',
      sessions: [{
        t: 'Who said what, and what changed',
        s: 'Matching options to speakers and items.',
        md: `
## Matching in Part 3
You may be asked to match **options (A–F)** to **items**, such as which **student** holds which opinion, or which **stage** of a project has which problem.

## Practice script D (read aloud once)
**Tutor:** Let’s review your presentation. Hannah, what do you think went well?
**Hannah:** I think the visuals were clear, although the timing was too long.
**Owen:** I’d say the opposite. The slides had too much text, but I felt the timing was fine.
**Tutor:** Hannah’s right that you ran over by four minutes. Owen, you’re right about the text. For next time, I suggest cutting each slide to three bullet points.
**Hannah:** I’ll shorten my section.
**Owen:** I’ll rewrite my slides.

### Matching task
**Match each student with a comment.** (A = clear visuals, B = too much text, C = timing too long, D = poor delivery)
- **Hannah:** A (visuals clear) and C (timing was too long)
- **Owen:** B (too much text)

## Tips
- Write **names or initials** (H and O) next to your notes as you listen.
- **Opinions often contrast**: *Hannah… although; Owen… the opposite.*
- The **tutor’s summary** may confirm the correct answer (*Hannah’s right that…*).

## Language to watch
| Expression | Meaning |
| --- | --- |
| I’d say the opposite | I disagree |
| to some extent | partly |
| not entirely | partly disagree |
| in the end | finally |
| what I meant was | clarification |

## Handling speed
Part 3 can be fast. Stay calm, use the **preparation time**, and **do not stop** to think about one answer.
`,
        q: [
          mc('In script D, which student says the slides had too much text?', 'Owen', 'Owen says the slides had too much text.', [
            ['Hannah', 'Hannah says the visuals were clear and timing too long.'],
            ['The tutor', 'The tutor agrees with Owen’s comment.'],
            ['Neither', 'Owen says it.'],
          ]),
          mc('In script D, what does the tutor suggest for next time?', 'Cut each slide to three bullet points', 'The tutor says this directly.', [
            ['Add more slides', 'The tutor wants less text.'],
            ['Speak more slowly', 'This is not suggested.'],
            ['Remove the visuals', 'The visuals were clear.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Part 3',
    tasks: [
      mc('Use script C. Why does the tutor suggest interviews?', 'They would give more detailed information', 'The tutor says interviews would give more detailed information.', [
        ['Questionnaires are not allowed', 'This is not said.'],
        ['The headteacher asked for it', 'This is not said.'],
        ['Interviews are shorter', 'This is not said.'],
      ]),
      mc('Use script C. What do the students decide to do about data?', 'Use both a questionnaire and interviews', 'Marco says, “We’ll do both.”', [
        ['Only a questionnaire', 'They decide to do both.'],
        ['Only interviews', 'They decide to do both.'],
        ['Use existing data only', 'This is not said.'],
      ]),
      mc('Use script D. How many minutes over time did the presentation run?', 'Four', 'The tutor says they ran over by four minutes.', [
        ['Two', 'This is not mentioned.'],
        ['Six', 'This is not mentioned.'],
        ['Ten', 'This is not mentioned.'],
      ]),
      mc('A speaker says, “I did think wind was more interesting, but…” What does this signal?', 'A change of mind', 'Did think… but… shows a changed opinion.', [
        ['Agreement with the first idea', 'The speaker moves away from it.'],
        ['A question', 'It is a statement.'],
        ['A date', 'No date is given.'],
      ]),
      mc('Which phrase shows disagreement?', 'I’d say the opposite', 'It expresses disagreement.', [
        ['That’s true', 'This shows agreement.'],
        ['Exactly', 'This shows agreement.'],
        ['I agree', 'This shows agreement.'],
      ]),
      mc('Why is it useful to write initials next to your notes in Part 3?', 'To record who said what', 'Questions often ask which speaker holds which opinion.', [
        ['To save time writing the answers', 'The purpose is to track speakers.'],
        ['Because speakers repeat each other', 'They do not necessarily repeat.'],
        ['It is required by the instructions', 'It is just a useful strategy.'],
      ]),
      tf('In Part 3, a speaker who mentions an idea always accepts it.', false, 'Speakers often mention ideas and then reject them, so the statement is false.', 'Speakers often reject ideas they mention. The statement is false.'),
    ],
  },
};
