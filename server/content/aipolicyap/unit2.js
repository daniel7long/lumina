import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Hong Kong has no AI statute. Binding privacy law, government frameworks, privacy guidance and financial regulators fill the space.',
  modules: {
    2: {
      summary: 'Guidance-led governance on top of the Personal Data (Privacy) Ordinance.',
      sessions: [{
        t: 'Hong Kong: guidance on top of binding privacy law',
        s: 'Learn who issues what and what is binding.',
        md: `
${STATUS_NOTE}

## No dedicated AI law
Hong Kong has no comprehensive AI statute, and sources as of 2026 describe none as proposed. AI governance works through **existing binding law** and a set of **non-statutory frameworks and guidelines**.

## The binding layer
The **Personal Data (Privacy) Ordinance (PDPO)** applies whenever an AI system handles personal data. Other general laws, for example on intellectual property and consumer protection, also apply.

## The guidance layer
- **Privacy Commissioner for Personal Data (PCPD)**: ethics guidance for AI (2021), a **Model Personal Data Protection Framework for AI** (June 2024), and a **checklist for staff use of generative AI** (March 2025).
- **Digital Policy Office (DPO)**: the **Ethical AI Framework**, first published in June 2023 and updated since, most recently reported as December 2025, and a voluntary **Generative AI Technical and Application Guideline** for developers, service providers and users.
- **Financial regulators**: the Hong Kong Monetary Authority (HKMA) issued principles on AI and a circular on consumer protection in the use of generative AI. The Securities and Futures Commission (SFC) issued a circular on generative AI language models in November 2024.
- The **Judiciary** has guidelines for judges and staff on generative AI.

## Direction of travel
Reports on the 2026 Policy Address describe a planned Commissioner for AI post in the Digital Policy Office and a Law Reform Commission review related to deepfake crime. Treat these as developments to verify against official sources.

## Why this approach
Guidance lets organisations adapt quickly, while the binding privacy law gives a firm base. The cost is that duties differ by sector and are not all enforceable in the same way.

## Common traps
- Assuming guidelines are binding. Most are voluntary, but the PDPO is binding.
- Forgetting sector regulators if you work in finance.
`,
        q: [
          mc('Which Hong Kong law is binding when an AI system processes personal data?', 'The Personal Data (Privacy) Ordinance', 'It applies to personal data whatever the technology.', [
            ['The AI Ordinance', 'Hong Kong has no dedicated AI ordinance.'],
            ['The Ethical AI Framework', 'That is government guidance, not a statute.'],
            ['The Model Framework, as a statute', 'It is non-statutory guidance.'],
          ]),
          mc('Who published the Ethical AI Framework and the Generative AI Technical and Application Guideline?', 'The Digital Policy Office', 'The DPO issues both, and updates them.', [
            ['The Judiciary', 'The Judiciary has its own guidelines for judges.'],
            ['The Securities and Futures Commission', 'The SFC issues circulars for licensed firms.'],
            ['A private company', 'These are government documents.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Hong Kong SAR',
    tasks: [
      mc('Does Hong Kong have a comprehensive AI statute?', 'No, it governs AI through existing law and guidance', 'Sources as of 2026 describe no comprehensive AI statute.', [
        ['Yes, passed in 2024', 'No such statute is described.'],
        ['Yes, run by the HKMA', 'The HKMA issues sector guidance, not an AI statute.'],
        ['It has banned AI', 'There is no ban.'],
      ]),
      mc('What did the PCPD publish in June 2024?', 'A Model Personal Data Protection Framework for AI', 'It guides organisations on personal data and AI.', [
        ['A criminal code for AI', 'It is guidance, not a criminal code.'],
        ['A stock market rule', 'That is the SFC area.'],
        ['The Ethical AI Framework', 'That is a Digital Policy Office document.'],
      ]),
      mc('Which regulators issued generative AI circulars for finance?', 'The HKMA and the SFC', 'Both issued circulars for their regulated firms.', [
        ['Only the Judiciary', 'The Judiciary has guidelines for its own staff.'],
        ['The PCPD only', 'The PCPD covers personal data.'],
        ['The Education Bureau', 'No such circular is described here.'],
      ]),
      mc('Why does Hong Kong rely on guidance?', 'It lets organisations adapt quickly, but most guidance is not binding', 'This is the trade-off of a guidance-led approach.', [
        ['Because guidance is always enforced by fines', 'Most of it is voluntary.'],
        ['Because privacy law does not exist', 'The PDPO exists and is binding.'],
        ['Because AI is not used there', 'AI is widely used.'],
      ]),
      tf('The Generative AI Technical and Application Guideline is a voluntary guideline.', true, 'It gives practical direction and is voluntary.', 'It is described as voluntary guidance.'),
      tf('The PDPO stops applying when personal data is processed by AI.', false, 'This is not correct as stated.', 'The PDPO applies to personal data whether or not AI is used.'),
      wtask({
        prompt: 'In about 60–90 words, describe what a bank in Hong Kong should check before launching a generative AI chatbot for customers. Name at least two sources of rules or guidance.',
        scenario: 'A bank plans a customer chatbot.',
        starter: 'Before launch the bank should check ',
        minWords: 55,
        checklist: ['Names privacy law', 'Names a financial regulator', 'Mentions guidance'],
        modelAnswer: 'Before launch the bank should check the Personal Data (Privacy) Ordinance, because the chatbot will handle customer personal data, and the PCPD model framework for AI. It should also follow the HKMA circular on consumer protection in the use of generative AI, which is addressed to authorised institutions. The Digital Policy Office guideline is voluntary but a useful reference. The bank should document its risk checks, keep human oversight and test the chatbot before release.',
        groups: [
          ['priv', 'Privacy law', ['pdpo', 'privacy', 'personal data', 'pcpd'], 30, 'You named privacy law or the PCPD.', 'Name the privacy law or the PCPD.'],
          ['fin', 'Financial regulator', ['hkma', 'monetary authority', 'sfc', 'circular'], 30, 'You named a financial regulator.', 'Name the HKMA or another financial regulator.'],
          ['guide', 'Guidance', ['guideline', 'framework', 'guidance', 'voluntary', 'digital policy office'], 20, 'You mentioned guidance.', 'Mention a framework or guideline.'],
        ],
      }),
    ],
  },
};
