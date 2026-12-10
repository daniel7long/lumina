import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Singapore governs AI with voluntary frameworks, testing tools and a national strategy, on top of binding data protection and sector rules.',
  modules: {
    7: {
      summary: 'Three layers: strategy, voluntary frameworks and tools, and existing binding law.',
      sessions: [{
        t: 'Singapore: voluntary frameworks and testing',
        s: 'See how practical guidance and tools replace a single AI statute.',
        md: `
${STATUS_NOTE}

## No single AI statute
Singapore has no comprehensive AI Act. Descriptions of its approach usually give **three layers**.

## Layer 1: national strategy
The **National AI Strategy 2.0** (December 2023) sets national goals. A National AI Council under the Prime Minister's Office is described as coordinating strategy.

## Layer 2: voluntary frameworks and tools
The **Infocomm Media Development Authority (IMDA)** and the **AI Verify Foundation** publish:
- the **Model AI Governance Framework** (2019, second edition 2020),
- a **Generative AI** edition (May 2024),
- a **Model AI Governance Framework for Agentic AI**, published in January 2026 and updated on 20 May 2026. It is reported as one of the first government frameworks on agentic AI. It stresses that humans stay accountable, with checkpoints for human approval, access controls, guardrails and monitoring.
- **AI Verify**, a testing and reporting toolkit that helps organisations show that their AI claims can be checked.

All of these are **voluntary**.

## Layer 3: binding law
Binding duties come from existing law, chiefly the **Personal Data Protection Act**, and from sector regulators such as the Monetary Authority of Singapore, the Cyber Security Agency and the Ministry of Health.

## Why this works for Singapore
The approach is quick to update, and it gives organisations practical steps. The trade-off is that a company must choose to follow voluntary guidance, and gaps are filled by sector rules.

## Common traps
- Calling the frameworks "regulations". They are voluntary guidance.
- Forgetting the PDPA when personal data trains or runs a model.
`,
        q: [
          mc('What is the status of IMDA’s Model AI Governance Frameworks?', 'Voluntary guidance', 'They give practices but are not binding statutes.', [
            ['Binding criminal law', 'They are voluntary.'],
            ['A tax rule', 'They are governance guidance.'],
            ['Only for banks', 'They are general frameworks.'],
          ]),
          mc('What is AI Verify?', 'A testing and reporting toolkit', 'It helps organisations make AI claims that can be checked.', [
            ['A national ID card', 'It is a testing toolkit.'],
            ['A court', 'It is not a court.'],
            ['An AI chatbot for citizens', 'It is a governance testing tool.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 7 assessment · Singapore',
    tasks: [
      mc('Does Singapore have a comprehensive AI Act?', 'No, it uses strategy, voluntary frameworks and existing law', 'The three-layer model is how its approach is described.', [
        ['Yes, passed in 2023', 'No such Act is described.'],
        ['Yes, in January 2026', 'January 2026 is when the agentic AI framework was published.'],
        ['It bans AI', 'There is no ban.'],
      ]),
      mc('Which framework was first published in January 2026?', 'The Model AI Governance Framework for Agentic AI', 'It was updated on 20 May 2026.', [
        ['The first Model AI Governance Framework', 'That was 2019.'],
        ['The National AI Strategy 2.0', 'That was December 2023.'],
        ['The PDPA', 'That is a data law.'],
      ]),
      mc('What does the agentic AI framework stress?', 'Humans remain accountable, with approval checkpoints and monitoring', 'It sets out controls such as guardrails and logging.', [
        ['Agents are legally persons', 'It stresses human accountability.'],
        ['Remove all oversight', 'It stresses meaningful oversight.'],
        ['Only speed matters', 'Safety and accountability matter.'],
      ]),
      mc('Which law is a main binding source for personal data in AI?', 'The Personal Data Protection Act', 'It applies whatever technology is used.', [
        ['The AI Verify Act', 'No such Act is described.'],
        ['The National AI Strategy', 'It is a strategy, not a statute.'],
        ['None', 'The PDPA applies.'],
      ]),
      tf('Singapore’s Model AI Governance Frameworks are voluntary.', true, 'They are voluntary guidance.', 'They are voluntary.'),
      tf('Sector regulators play no role in Singapore’s AI governance.', false, 'This is not correct as stated.', 'Sector regulators such as MAS add binding sector rules.'),
      wtask({
        prompt: 'In about 60–90 words, explain the three layers of Singapore’s approach and which layer is binding.',
        scenario: 'A start-up asks whether it must follow the Model AI Governance Framework.',
        starter: 'Singapore’s approach has three layers: ',
        minWords: 55,
        checklist: ['Names strategy', 'Names voluntary frameworks and tools', 'Names binding law'],
        modelAnswer: 'Singapore’s approach has three layers: a national strategy that sets goals, voluntary frameworks and tools such as the Model AI Governance Framework and AI Verify, and binding law such as the Personal Data Protection Act and sector rules. The frameworks are voluntary, so the start-up is not required to follow them, but it must follow the binding law, and following the frameworks is good practice and can help it show responsible use.',
        groups: [
          ['strat', 'Strategy', ['strategy', 'national ai strategy', 'goals'], 20, 'You named the strategy layer.', 'Name the national strategy layer.'],
          ['vol', 'Voluntary layer', ['voluntary', 'framework', 'ai verify', 'imda'], 30, 'You named the voluntary layer.', 'Describe the voluntary frameworks and tools.'],
          ['bind', 'Binding layer', ['pdpa', 'personal data', 'binding', 'sector', 'law'], 30, 'You named the binding layer.', 'Name the binding law.'],
        ],
      }),
    ],
  },
};
