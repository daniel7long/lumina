import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Japan chose a promotion-first AI Promotion Act without penalties, backed by a Cabinet-level headquarters, a rolling AI Basic Plan and non-binding guidelines.',
  modules: {
    5: {
      summary: 'Promotion first, soft law for business, binding law applied as it already exists.',
      sessions: [{
        t: 'Japan: the AI Promotion Act',
        s: 'See how a promotion law, a plan and guidelines fit together.',
        md: `
${STATUS_NOTE}

## The Act
Japan enacted the **Act on the Promotion of Research and Development and Utilization of AI-Related Technology**, usually called the **AI Promotion Act**, in May 2025. It was fully in force on **1 September 2025**. It is a promotion framework, not a risk-tiered regulation like the EU AI Act, and it has **no specific penalties**.

## Institutions
- The **AI Strategy Headquarters** sits in the Cabinet, chaired by the Prime Minister with all Cabinet ministers as members. It held its first meeting on 12 September 2025.
- An **expert panel** and a **council** of ministries and agencies support it.

## The AI Basic Plan
The Act requires a national **AI Basic Plan**. The first plan was decided by Cabinet on 23 December 2025, and a second-phase plan on 14 July 2026. The plan is designed to be reviewed and updated regularly. It is a government strategy, not a rulebook.

## Guidelines
- A **guideline on appropriate research, development and use of AI**, decided by the Headquarters in December 2025 under Article 13 of the Act.
- The **AI Guidelines for Business** from the Ministry of Internal Affairs and Communications and the Ministry of Economy, Trade and Industry. Version 1.2 is dated 31 March 2026. These are non-binding soft law.

## What is binding
Existing laws still apply to AI. Examples are the **Act on the Protection of Personal Information** and the **Copyright Act**. The Act also lets the government investigate and give guidance on improper use that harms citizens.

## Common traps
- Reading "promotion act" as "no rules". Binding laws still apply.
- Treating the Basic Plan or guidelines as enforceable law.
`,
        q: [
          mc('What best describes Japan’s AI Promotion Act?', 'A promotion-focused framework with no specific penalties', 'It builds institutions and a plan rather than risk tiers and fines.', [
            ['A risk-tiered law with heavy fines', 'That describes a different model.'],
            ['A ban on generative AI', 'The Act promotes AI use and development.'],
            ['A trade treaty', 'It is domestic legislation.'],
          ]),
          mc('Who chairs the AI Strategy Headquarters?', 'The Prime Minister', 'All Cabinet ministers are members.', [
            ['The Governor of the central bank', 'The Prime Minister chairs it.'],
            ['A university president', 'It is a Cabinet body.'],
            ['An industry association', 'It is a government body.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Japan',
    tasks: [
      mc('When was the AI Promotion Act fully in force?', '1 September 2025', 'This is the date reported for full enforcement.', [
        ['1 January 2026', 'That is not the reported date.'],
        ['23 December 2025', 'That is when the first Basic Plan was decided.'],
        ['14 July 2026', 'That is when the second-phase plan was approved.'],
      ]),
      mc('What is the AI Basic Plan?', 'A Cabinet-decided government strategy reviewed regularly', 'The first plan was in December 2025 and the second in July 2026.', [
        ['A binding penal code', 'It is a strategy, not a rulebook.'],
        ['A private company policy', 'It is a government plan.'],
        ['A court ruling', 'It is a Cabinet decision.'],
      ]),
      mc('What is the status of the AI Guidelines for Business?', 'Non-binding soft law from ministries', 'Businesses use them as a reference.', [
        ['Binding criminal law', 'They are not binding.'],
        ['Part of the Constitution', 'They are guidelines.'],
        ['Repealed in 2026', 'Version 1.2 is dated March 2026.'],
      ]),
      mc('Which existing law still applies to AI in Japan?', 'The Act on the Protection of Personal Information', 'Binding existing laws apply alongside the Act.', [
        ['None, because the AI Act replaced all laws', 'Existing laws still apply.'],
        ['Only the Basic Plan', 'The Plan is not a law.'],
        ['Only foreign laws', 'Japanese law applies.'],
      ]),
      tf('The AI Promotion Act sets out specific fines for each violation.', false, 'This is not correct as stated.', 'It is described as having no specific penalties.'),
      tf('The AI Strategy Headquarters is chaired by the Prime Minister.', true, 'The Prime Minister chairs it, with all Cabinet ministers as members.', 'The Prime Minister chairs it.'),
      wtask({
        prompt: 'In about 60–90 words, explain how Japan combines a promotion act, a plan, guidelines and existing laws, and which of these are binding.',
        scenario: 'A developer asks which Japanese rules matter for a new AI product.',
        starter: 'Japan combines a promotion act with ',
        minWords: 55,
        checklist: ['Names the Act and the Plan', 'Names guidelines as non-binding', 'Names a binding existing law'],
        modelAnswer: 'Japan combines a promotion act with a Cabinet-level AI Strategy Headquarters and a regularly updated AI Basic Plan. The guidelines for business are non-binding soft law. The binding parts are the existing laws, such as the Act on the Protection of Personal Information and the Copyright Act, which still apply to AI. So a developer should treat the guidelines as good practice and make sure the product complies with those binding laws.',
        groups: [
          ['act', 'Act and plan', ['promotion act', 'basic plan', 'headquarters', 'strategy'], 25, 'You named the Act or the Plan.', 'Name the Act and the Basic Plan.'],
          ['soft', 'Soft law', ['non-binding', 'soft law', 'guideline', 'voluntary'], 25, 'You described the guidelines as non-binding.', 'Say the guidelines are non-binding.'],
          ['bind', 'Binding law', ['personal information', 'copyright', 'existing law', 'binding'], 30, 'You named a binding existing law.', 'Name a binding existing law.'],
        ],
      }),
    ],
  },
};
