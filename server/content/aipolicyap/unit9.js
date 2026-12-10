import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Australia has no AI Act. The December 2025 National AI Plan dropped proposed mandatory guardrails in favour of existing laws, voluntary guidance and an AI Safety Institute.',
  modules: {
    9: {
      summary: 'Technology-neutral existing law, guidance, and a safety institute.',
      sessions: [{
        t: 'Australia: the National AI Plan',
        s: 'Follow the shift from proposed guardrails to existing law.',
        md: `
${STATUS_NOTE}

## From guardrails to a plan
In September 2024 the government proposed **ten mandatory guardrails** for high-risk AI and published a Voluntary AI Safety Standard. On **2 December 2025** the **National AI Plan** did **not proceed** with the mandatory guardrails. It chose to manage AI through existing laws it called "largely technology-neutral", such as privacy, consumer, anti-discrimination, online safety, copyright and work health and safety law.

## Institutions and guidance
- The **Australian AI Safety Institute**, funded with A$29.9 million, was announced in November 2025 and reported as operating from early to mid-2026. It tests and advises. It is not described as an enforcement body.
- The **Guidance for AI Adoption** (October 2025) from the National AI Centre replaced the Voluntary AI Safety Standard.
- Sector regulators apply their own laws, for example on privacy and consumer protection.

## Developments in 2026
Commentary in 2026 describes further moves, for example a July 2026 government commitment to Australian Standards for AI, expected to be legislated in early 2027, and a National Cabinet decision on mandatory standards for large data centres. Sources differ on details, so check official announcements before relying on any of these points.

## Reading the pattern
Australia is an example of "use existing law first". It keeps regulatory flexibility, but critics point to gaps for high-risk uses.

## Common traps
- Saying Australia "banned" or "adopted" the guardrails. The Plan did not proceed with them.
- Treating the Safety Institute as a licensing body.
`,
        q: [
          mc('What did the December 2025 National AI Plan decide about mandatory guardrails?', 'It did not proceed with them and relied on existing laws', 'Existing technology-neutral laws and guidance were chosen.', [
            ['It made all ten guardrails law', 'The guardrails were not adopted.'],
            ['It banned AI', 'No ban was made.'],
            ['It repealed privacy law', 'Existing laws were kept.'],
          ]),
          mc('What is the role of the Australian AI Safety Institute?', 'To test and advise, not to enforce', 'It has a monitoring and analysis role.', [
            ['To license every AI product', 'It is not a licensing gate.'],
            ['To collect taxes', 'It is not a tax body.'],
            ['To run elections', 'It has no such role.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 9 assessment · Australia',
    tasks: [
      mc('When was the National AI Plan released?', '2 December 2025', 'It did not proceed with mandatory guardrails.', [
        ['5 September 2024', 'That is when guardrails were proposed.'],
        ['20 February 2026', 'That is an Indian date.'],
        ['1 January 2027', 'No such date applies.'],
      ]),
      mc('How many mandatory guardrails were proposed in 2024?', 'Ten', 'They were proposed for high-risk AI.', [
        ['Two', 'Ten were proposed.'],
        ['Fifty', 'Ten were proposed.'],
        ['None', 'Ten were proposed in 2024.'],
      ]),
      mc('Which kind of law does the Plan rely on?', 'Existing technology-neutral laws like privacy and consumer law', 'Sector regulators enforce these.', [
        ['A new AI Act only', 'There is no AI Act.'],
        ['Only voluntary rules', 'Existing binding laws also apply.'],
        ['Foreign law', 'Australian law applies.'],
      ]),
      mc('What replaced the Voluntary AI Safety Standard in October 2025?', 'The Guidance for AI Adoption', 'It came from the National AI Centre.', [
        ['The AI Act', 'There is no AI Act.'],
        ['The Basic Plan', 'That is a Japanese instrument.'],
        ['The Safety Institute', 'That is a body, not guidance.'],
      ]),
      tf('Australia has a standalone AI Act in force.', false, 'This is not correct as stated.', 'Sources as of late 2026 say there is no AI Act.'),
      tf('Commentary in 2026 describes further moves on standards, so officials should be checked for updates.', true, 'Sources differ, so check official announcements.', 'The position is still developing.'),
      wtask({
        prompt: 'In about 60–90 words, explain Australia’s approach after December 2025 and one criticism or risk of it.',
        scenario: 'A friend asks if AI is regulated in Australia.',
        starter: 'After December 2025 Australia relies on ',
        minWords: 55,
        checklist: ['Names existing law', 'Names the Safety Institute or guidance', 'Gives a criticism or risk'],
        modelAnswer: 'After December 2025 Australia relies on existing technology-neutral laws, such as privacy, consumer and anti-discrimination law, plus voluntary guidance and a new AI Safety Institute, instead of mandatory guardrails. So AI is regulated, but through general laws, not an AI Act. A criticism is that high-risk uses may fall into gaps, and that guidance is voluntary, so the position may change as standards develop.',
        groups: [
          ['exist', 'Existing law', ['existing', 'privacy', 'consumer', 'technology-neutral', 'laws'], 30, 'You named existing law.', 'Name existing laws.'],
          ['inst', 'Institute or guidance', ['safety institute', 'guidance', 'voluntary', 'plan'], 25, 'You named the institute or guidance.', 'Name the Safety Institute or guidance.'],
          ['crit', 'Criticism', ['gap', 'criticism', 'risk', 'critic', 'weak', 'change'], 25, 'You gave a criticism or risk.', 'Give one criticism or risk.'],
        ],
      }),
    ],
  },
};
