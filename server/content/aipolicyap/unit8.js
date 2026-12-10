import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'India has no AI statute. It relies on principle-based guidelines, binding IT Rules on synthetic content, data protection law and sector regulators.',
  modules: {
    8: {
      summary: 'Guidelines first, with binding rules for synthetic media and personal data.',
      sessions: [{
        t: 'India: guidelines, IT Rules and data protection',
        s: 'Separate the voluntary guidelines from the binding rules.',
        md: `
${STATUS_NOTE}

## The guidelines
On 5 November 2025 the Ministry of Electronics and Information Technology (MeitY) released the **India AI Governance Guidelines** under the **IndiaAI Mission**. They are principle-based and voluntary, built on seven guiding principles, which the sources call "sutras". The drafting committee concluded that a separate AI law was not needed at that stage, because existing laws such as the IT Act, the IT Rules and the DPDP Act can address many risks.

## The binding rules on synthetic content
Amendments to the **IT Rules, 2021** took effect on **20 February 2026**. They deal with **synthetically generated information**: realistic AI-made audio, images and video.
- Platforms that let users create such content must label it **prominently** and embed **provenance metadata**.
- Unlawful categories must be blocked.
- Intermediaries face much shorter takedown deadlines. Sources report three hours for certain orders, but one source gave a different figure, so check the rule text.

## Data protection
The **Digital Personal Data Protection Act, 2023** applies to personal data used in AI. The **DPDP Rules** were notified in November 2025 and phase in, with core duties reported from May 2027.

## Sector regulators
The Reserve Bank, the securities regulator and the insurance regulator are developing or issuing AI expectations for finance.

## Investment
The IndiaAI Mission funds compute, models, datasets and skills, reported at about 10,372 crore rupees.

## Common traps
- Treating the Governance Guidelines as binding. The IT Rules amendments are the binding AI-specific rules.
- Forgetting that the DPDP Act phases in over time.
`,
        q: [
          mc('What is the status of the India AI Governance Guidelines of November 2025?', 'Voluntary, principle-based guidance', 'They are guidance, not a new law.', [
            ['A binding AI statute', 'The committee did not propose a separate AI law.'],
            ['A tax law', 'It is a governance document.'],
            ['A court order', 'It is a ministry document.'],
          ]),
          mc('What did the 2026 IT Rules amendments require for synthetic media?', 'Prominent labels and provenance metadata', 'This applies to platforms that enable realistic synthetic content.', [
            ['A ban on all AI content', 'The rules require labelling and blocking of unlawful categories, not a ban.'],
            ['Nothing', 'There are labelling duties.'],
            ['Payment of a fee', 'No such fee is described.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 8 assessment · India',
    tasks: [
      mc('Which ministry released the India AI Governance Guidelines?', 'MeitY', 'MeitY released them under the IndiaAI Mission.', [
        ['The Ministry of Agriculture', 'It was MeitY.'],
        ['The Supreme Court', 'It was a ministry.'],
        ['The central bank', 'It was MeitY.'],
      ]),
      mc('Why did the guidelines not propose a separate AI law?', 'The committee concluded existing laws can address many AI risks at this stage', 'It named the IT Act, IT Rules and DPDP Act.', [
        ['Because AI is not used in India', 'AI is widely used.'],
        ['Because a law was already passed in 2020', 'No such law is described.'],
        ['Because the guidelines are illegal', 'They are valid guidance.'],
      ]),
      mc('When did the IT Rules amendments on synthetic content take effect?', '20 February 2026', 'This is the date reported for the amendments.', [
        ['5 November 2025', 'That is when the Guidelines were released.'],
        ['1 March 2026', 'That is a Vietnamese date.'],
        ['14 May 2027', 'That is a reported DPDP duty date.'],
      ]),
      mc('Which law covers personal data used in AI?', 'The Digital Personal Data Protection Act, 2023', 'Its rules phase in over time.', [
        ['The IndiaAI Act', 'No such Act is described.'],
        ['The Guidelines alone', 'They are voluntary.'],
        ['The Copyright Act only', 'The DPDP Act covers personal data.'],
      ]),
      tf('The India AI Governance Guidelines create fines for companies.', false, 'This is not correct as stated.', 'They are voluntary guidance and do not create fines.'),
      tf('Platforms must label realistic synthetic media under the IT Rules amendments.', true, 'Labelling and provenance metadata are required.', 'The amendments require labelling.'),
      wtask({
        prompt: 'In about 60–90 words, separate the voluntary and binding parts of India’s AI governance, with one example of each.',
        scenario: 'A platform in India lets users generate realistic videos.',
        starter: 'In India the voluntary part is ',
        minWords: 55,
        checklist: ['Names the guidelines as voluntary', 'Names a binding rule', 'Applies it to the platform'],
        modelAnswer: 'In India the voluntary part is the India AI Governance Guidelines from MeitY, which set principles but create no penalties. The binding part includes the 2026 IT Rules amendments, which require prominent labels and provenance metadata on synthetic media, and the DPDP Act on personal data. A platform that lets users generate realistic videos must therefore label them and follow the takedown duties, and should also follow the guidelines as good practice.',
        groups: [
          ['vol', 'Voluntary part', ['guidelines', 'voluntary', 'principles', 'meity'], 25, 'You named the voluntary guidelines.', 'Name the guidelines as voluntary.'],
          ['bind', 'Binding part', ['it rules', 'dpdp', 'binding', 'label'], 30, 'You named a binding rule.', 'Name a binding rule.'],
          ['apply', 'Applies it', ['platform', 'videos', 'provenance', 'takedown', 'metadata'], 25, 'You applied it to the platform.', 'Apply the rule to the platform.'],
        ],
      }),
    ],
  },
};
