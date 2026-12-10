import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Taiwan passed a framework AI Basic Act in December 2025. It sets principles and duties for government and leaves binding rules for private firms to later sector rules.',
  modules: {
    4: {
      summary: 'A short framework law with seven principles and no penalties.',
      sessions: [{
        t: 'Taiwan: the AI Basic Act',
        s: 'Understand a framework law and what comes next.',
        md: `
${STATUS_NOTE}

## Timeline
The Executive Yuan approved a draft on 28 August 2025. The Legislative Yuan passed the **AI Basic Act** on 23 December 2025, and it was promulgated and took effect on **14 January 2026**.

## What the Act is
It is a **framework law** of 20 articles. It sets principles and tells government agencies what to do, rather than placing direct obligations and fines on companies. Analysts note that it contains no penalties.

## Seven principles
Sources list the principles as sustainability and well-being, human autonomy, privacy and data governance, cybersecurity and safety, transparency and explainability, fairness and non-discrimination, and accountability.

## Who does what
- The **National Science and Technology Council** is the central competent authority, and local governments are local competent authorities.
- The Executive Yuan sets up a **national AI strategy committee** chaired by the Premier, which coordinates policy and the national AI development guidelines.
- The Act takes a **sector-based approach** to personal data protection, so existing data laws and sector regulators carry much of the detail.

## Risk framework to come
The Act points toward risk classification. One analysis reports that a government risk framework was published in July 2026, and that binding duties for private organisations arrive later through sector rules. Check the official source for the current status.

## Why it matters
A framework law signals direction and gives agencies a legal basis to act. Businesses should watch for sector rules rather than assume nothing applies.

## Common traps
- Treating a framework law as a list of company obligations.
- Forgetting that data protection law still applies.
`,
        q: [
          mc('When did Taiwan’s AI Basic Act take effect?', '14 January 2026', 'It was passed on 23 December 2025 and promulgated on 14 January 2026.', [
            ['23 December 2025', 'That is when the Legislative Yuan passed it.'],
            ['28 August 2025', 'That is when the Executive Yuan approved the draft.'],
            ['1 March 2026', 'That is a Vietnamese date, not Taiwan’s.'],
          ]),
          mc('What kind of law is the AI Basic Act?', 'A framework law that sets principles and agency duties', 'It does not put direct fines on companies.', [
            ['A criminal code for AI', 'It has no penalties.'],
            ['A tax law', 'It is about AI governance.'],
            ['A trade agreement', 'It is domestic law.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Taiwan',
    tasks: [
      mc('Which body is the central competent authority under the Act?', 'The National Science and Technology Council', 'Local governments are local competent authorities.', [
        ['The central bank', 'It is not named as the AI authority.'],
        ['A private association', 'The authority is governmental.'],
        ['The courts', 'Courts are not the competent authority.'],
      ]),
      mc('Who chairs the national AI strategy committee?', 'The Premier', 'The Executive Yuan sets it up, chaired by the Premier.', [
        ['The President', 'The Premier chairs it.'],
        ['A company CEO', 'It is a government committee.'],
        ['The Speaker', 'The Premier chairs it.'],
      ]),
      mc('Which is one of the seven principles?', 'Transparency and explainability', 'It appears in the list of principles.', [
        ['Maximum secrecy', 'This is the opposite of a principle.'],
        ['Unlimited data collection', 'The principles include privacy and data governance.'],
        ['Profit first', 'Profit is not one of the seven principles.'],
      ]),
      mc('Why should businesses still watch for sector rules?', 'Binding duties for private firms come later through sector rules', 'The Act itself is a framework.', [
        ['Because the Act bans all AI', 'It does not ban AI.'],
        ['Because the Act has heavy fines', 'It contains no penalties.'],
        ['Because it ends in 2027', 'No such end date is described.'],
      ]),
      tf('The AI Basic Act contains financial penalties for companies.', false, 'This is not correct as stated.', 'Analysts note the Act contains no penalties.'),
      tf('The Legislative Yuan passed the Act on 23 December 2025.', true, 'It passed on that date.', 'It passed on 23 December 2025.'),
      wtask({
        prompt: 'In about 60–90 words, explain what a framework law like Taiwan’s AI Basic Act does and does not do for a private company.',
        scenario: 'A manager asks whether the new law forces the company to change anything now.',
        starter: 'A framework law like the AI Basic Act ',
        minWords: 55,
        checklist: ['Says it sets principles', 'Says no direct fines or duties yet', 'Mentions sector rules'],
        modelAnswer: 'A framework law like the AI Basic Act sets principles and tells government agencies what to do, such as coordinating policy through a national committee. It does not put direct obligations or fines on private companies. The company should not expect immediate penalties, but it should follow the seven principles as good practice and watch for sector rules and the risk framework, because binding duties are expected to arrive through those later.',
        groups: [
          ['prin', 'Principles', ['principle', 'framework', 'agencies', 'government'], 25, 'You said the Act sets principles.', 'Say it sets principles and agency duties.'],
          ['nofine', 'No direct duties', ['no penalt', 'not put', 'does not', 'no fines', 'without penalt', 'no direct'], 30, 'You said there are no direct fines.', 'Say it has no direct fines or duties.'],
          ['sector', 'Sector rules', ['sector', 'later', 'risk framework', 'watch'], 25, 'You mentioned sector rules.', 'Mention sector rules to come.'],
        ],
      }),
    ],
  },
};
