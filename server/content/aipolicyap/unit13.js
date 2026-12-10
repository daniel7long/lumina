import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Malaysia relies on voluntary national AI governance guidelines and existing law while a proposed AI Governance Bill has been consulted on but not yet tabled.',
  modules: {
    13: {
      summary: 'Voluntary guidelines first, a statute proposed next.',
      sessions: [{
        t: 'Malaysia: guidelines and a proposed AI Governance Bill',
        s: 'Follow the sequence from guidelines to a bill.',
        md: `
${STATUS_NOTE}

## Voluntary guidelines first
In September 2024 the **National Guidelines on AI Governance and Ethics** set seven voluntary principles: fairness, transparency, privacy, security and safety, accountability, robustness and benefit to humanity. The **National AI Office (NAIO)**, established in December 2024 under the Ministry of Digital, leads policy under the "Towards an AI Nation 2030" strategy.

## Existing law
Binding rules come from existing law, such as the **Personal Data Protection Act 2010 (Act 709)**, plus sector rules, for example from Bank Negara Malaysia. Reports also mention AI and personal data guidance published in 2026, which you should check at the source.

## The proposed AI Governance Bill
On **10 July 2026** the NAIO published a **Public Consultation Paper** on an AI Governance Bill, and feedback closed on **31 July 2026**. As proposed, it would:
- cover the AI lifecycle for systems placed on the market, developed or used in Malaysia, with extraterritorial reach,
- use **three risk tiers**,
- include incident reporting and a sandbox,
- delegate enforcement to existing sector regulators, according to one analysis.

## Status
Sources in late 2026 say the Bill is **not yet tabled**. In October 2026 the Digital Minister told Parliament the Bill was complete and would go to Cabinet soon. Timing has slipped before, so treat any date as uncertain.

## Common traps
- Treating a consultation paper as a law.
- Forgetting the PDPA, which is binding now.
`,
        q: [
          mc('What is the status of the National Guidelines on AI Governance and Ethics?', 'Voluntary', 'They set seven principles but are not binding.', [
            ['A criminal statute', 'They are voluntary.'],
            ['Repealed', 'They remain the main guidance.'],
            ['Only for banks', 'They are general.'],
          ]),
          mc('What happened on 10 July 2026?', 'The National AI Office published a consultation paper on the AI Governance Bill', 'Feedback closed on 31 July 2026.', [
            ['The Bill became law', 'It had not been tabled.'],
            ['The NAIO was created', 'It was established in December 2024.'],
            ['AI was banned', 'No ban was made.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 13 assessment · Malaysia',
    tasks: [
      mc('Which body published the consultation paper?', 'The National AI Office (NAIO)', 'It is under the Ministry of Digital.', [
        ['The central bank', 'It was the NAIO.'],
        ['The Dewan Rakyat', 'It was the NAIO.'],
        ['A law firm', 'It was a government body.'],
      ]),
      mc('How many risk tiers did the proposed Bill use?', 'Three', 'Reports describe a three-tier classification.', [
        ['One', 'Three tiers are described.'],
        ['Seven', 'Seven is the number of voluntary principles.'],
        ['None', 'It is risk-based.'],
      ]),
      mc('Which existing Malaysian law is binding on AI that processes personal data?', 'The Personal Data Protection Act 2010', 'It is Act 709.', [
        ['The AI Governance Bill', 'It is not law yet.'],
        ['The Basic Plan', 'That is a Japanese instrument.'],
        ['None', 'The PDPA applies.'],
      ]),
      mc('What was the status of the Bill in late 2026?', 'Not yet tabled in Parliament', 'It was reported as going to Cabinet.', [
        ['In force', 'It was not in force.'],
        ['Repealed', 'It was not law.'],
        ['Passed by Parliament', 'It had not been tabled.'],
      ]),
      tf('The seven principles in the 2024 guidelines are voluntary.', true, 'They are voluntary principles.', 'They are voluntary.'),
      tf('A consultation paper has the force of law.', false, 'This is not correct as stated.', 'A consultation paper only proposes rules.'),
      wtask({
        prompt: 'In about 60–90 words, explain what applies in Malaysia today and what the AI Governance Bill would add.',
        scenario: 'A firm asks if it must follow the proposed Bill now.',
        starter: 'Today Malaysia relies on ',
        minWords: 55,
        checklist: ['Names guidelines and PDPA', 'Names what the Bill would add', 'Says it is not law yet'],
        modelAnswer: 'Today Malaysia relies on voluntary national guidelines on AI governance and ethics and on binding laws such as the Personal Data Protection Act and sector rules. The proposed AI Governance Bill would add a horizontal framework with risk tiers, incident reporting and a sandbox. It is not law yet, because it has not been tabled, so the firm does not have to follow it now, but it should prepare.',
        groups: [
          ['now', 'Today', ['guidelines', 'pdpa', 'personal data', 'voluntary', 'sector'], 30, 'You named what applies today.', 'Name the guidelines and the PDPA.'],
          ['add', 'Bill adds', ['risk tier', 'tiers', 'incident', 'sandbox', 'framework', 'horizontal'], 25, 'You named what the Bill would add.', 'Say what the Bill would add.'],
          ['not', 'Not law yet', ['not law', 'not yet', 'not tabled', 'proposed', 'draft'], 25, 'You said it is not law yet.', 'Say that the Bill is not law yet.'],
        ],
      }),
    ],
  },
};
