import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Thailand has a national AI strategy and sector guidance. A draft AI Act went to public hearing in July 2026 but is not yet law.',
  modules: {
    14: {
      summary: 'Strategy and guidance today, a draft statute pending.',
      sessions: [{
        t: 'Thailand: strategy and a draft AI Act',
        s: 'Tell a draft law from a binding rule.',
        md: `
${STATUS_NOTE}

## What applies today
As of late 2026 sources say Thailand has **no AI law in force**. Current policy rests on:
- the **National AI Strategy and Action Plan 2022–2027**,
- the **Personal Data Protection Act B.E. 2562 (2019)**, which is binding,
- guidance from the **Electronic Transactions Development Agency (ETDA)**, which sits under the Ministry of Digital Economy and Society, and sector guidance, for example from the Bank of Thailand, which consulted on an AI risk management policy in 2025.

## The path to a law
ETDA held a hearing in June 2025 on draft principles for a risk-based AI law. In February 2026 it published a draft decree and a draft decision on high-risk AI. In **July 2026** ETDA released a **full draft AI Act** for public hearing, which closed on **14 August 2026** (sources give slightly different release dates, 2 July or 9 July).

## What the draft proposes
Reports describe a statutory framework for developers, providers and deployers, **including overseas entities**, with risk tiers. High-risk AI would be designated by **royal decree**. Foreign providers would need a local representative. Many commercial details would be set later by royal decrees, committee notices and sector rules, and some analysts note possible strict liability and data localisation questions for specific sectors.

## Next steps
The draft must go through Cabinet and Parliament, receive Royal assent and be published in the Royal Gazette before it becomes law. Enactment is anticipated around 2026–2027, but the date is uncertain.

## Common traps
- Treating a draft hearing as law.
- Ignoring the PDPA, which applies now.
`,
        q: [
          mc('As of late 2026, what is Thailand’s AI Act?', 'A draft that went to public hearing, not yet law', 'It must pass Cabinet, Parliament and the Royal Gazette.', [
            ['A law in force since 2022', 'No AI law is in force.'],
            ['A repealed law', 'It is a draft.'],
            ['A treaty', 'It is domestic.'],
          ]),
          mc('Which agency prepared the draft AI Act?', 'The Electronic Transactions Development Agency (ETDA)', 'It is under the Ministry of Digital Economy and Society.', [
            ['The Bank of Thailand', 'It consulted on AI risk management for finance.'],
            ['The Royal Navy', 'It was ETDA.'],
            ['A university', 'It was ETDA.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 14 assessment · Thailand',
    tasks: [
      mc('When did the public hearing on the full draft AI Act close?', '14 August 2026', 'It opened in July 2026.', [
        ['1 March 2026', 'That is Vietnam’s date.'],
        ['31 July 2026', 'That is when Malaysia’s consultation closed.'],
        ['2027', 'It closed in 2026.'],
      ]),
      mc('How would high-risk AI be designated under the draft?', 'By royal decree', 'Many details would come from later decrees.', [
        ['By lottery', 'By royal decree.'],
        ['By each company alone', 'By decree.'],
        ['It would not be designated', 'It would be.'],
      ]),
      mc('Which binding Thai law applies to personal data in AI today?', 'The Personal Data Protection Act B.E. 2562 (2019)', 'It applies whatever the technology.', [
        ['The draft AI Act', 'It is a draft.'],
        ['The Basic Plan', 'That is a Japanese instrument.'],
        ['None', 'The PDPA applies.'],
      ]),
      mc('What would foreign providers need under the draft?', 'A local representative', 'The draft has extraterritorial reach.', [
        ['Nothing', 'A representative is proposed.'],
        ['A Thai passport', 'This is not described.'],
        ['A factory', 'A representative is proposed.'],
      ]),
      tf('Thailand had an AI law in force as of late 2026.', false, 'This is not correct as stated.', 'Sources say no AI law was in force.'),
      tf('The draft AI Act must be published in the Royal Gazette before it becomes law.', true, 'Parliament, Royal assent and the Gazette are required.', 'The Gazette step is required.'),
      wtask({
        prompt: 'In about 60–90 words, explain how to tell the difference between a draft law and a binding rule, using Thailand as the example.',
        scenario: 'A product manager read a news headline about "Thailand’s new AI law".',
        starter: 'A draft law is different from a binding rule because ',
        minWords: 55,
        checklist: ['Explains the steps to become law', 'Names the current binding law', 'Says to check official sources'],
        modelAnswer: 'A draft law is different from a binding rule because it has not completed the process. Thailand’s draft AI Act went to public hearing, but it still needs Cabinet, Parliament, Royal assent and publication in the Royal Gazette. Meanwhile the Personal Data Protection Act is binding. The product manager should check official sources and plan for the likely requirements without treating the draft as law.',
        groups: [
          ['steps', 'Steps to become law', ['parliament', 'cabinet', 'gazette', 'royal assent', 'process'], 30, 'You explained the steps to become law.', 'Explain what steps a draft still needs.'],
          ['bind', 'Binding law', ['pdpa', 'personal data', 'binding', 'in force'], 25, 'You named a binding law.', 'Name the binding law that applies now.'],
          ['check', 'Official sources', ['official', 'check', 'source', 'monitor', 'watch'], 20, 'You said to check official sources.', 'Say to check official sources.'],
        ],
      }),
    ],
  },
};
