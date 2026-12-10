import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Vietnam passed a standalone AI law in December 2025, in force from 1 March 2026, with three risk tiers, transitional periods and implementing decrees.',
  modules: {
    11: {
      summary: 'Southeast Asia’s first comprehensive AI statute.',
      sessions: [{
        t: 'Vietnam: the Law on Artificial Intelligence',
        s: 'Learn the three tiers and how details arrive by decree.',
        md: `
${STATUS_NOTE}

## The law
Vietnam's **Law on Artificial Intelligence (Law No. 134/2025/QH15)** was passed by the National Assembly on **10 December 2025** and took effect on **1 March 2026**. It is described as the first comprehensive, standalone AI statute in Southeast Asia, with 35 articles. It applies to Vietnamese and foreign organisations that research, develop, provide, deploy or use AI in Vietnam.

## Three risk tiers
- **High-risk** AI: systems that may cause significant harm to life, health, rights or interests, public interest or national security.
- **Medium-risk** AI.
- **Low-risk** AI.

Providers must classify their systems before use and notify the Ministry of Science and Technology of medium and high-risk systems. High-risk systems face duties such as conformity assessment, logging, human oversight and incident reporting. **Foreign suppliers** of high-risk systems must keep a legal point of contact in Vietnam.

## Other features
The law includes rules on AI-generated content, human oversight in important decisions, national AI infrastructure and a development fund, and a **regulatory sandbox**. It also has a chapter on national AI sovereignty.

## Transition and decrees
Systems already running before 1 March 2026 have transitional periods, reported as 12 months, or 18 months for finance, healthcare and education. **Decree 142/2026/ND-CP** (effective 1 May 2026) gave the first implementing detail, and a decision listing high-risk systems was reported for August 2026. Details sit in decrees, so check for updates.

## Common traps
- Counting the law as complete. Much operational detail is in decrees.
- Ignoring the transition dates for existing systems.
`,
        q: [
          mc('How many risk tiers does the Vietnamese AI law use?', 'Three', 'High, medium and low risk.', [
            ['Two', 'There are three tiers.'],
            ['Five', 'There are three tiers.'],
            ['None', 'It is risk-based.'],
          ]),
          mc('When did the Law on Artificial Intelligence take effect?', '1 March 2026', 'It was passed on 10 December 2025.', [
            ['10 December 2025', 'That is the date it was passed.'],
            ['1 May 2026', 'That is when Decree 142 took effect.'],
            ['14 January 2026', 'That is the date of Taiwan’s Act.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 11 assessment · Vietnam',
    tasks: [
      mc('Which ministry receives notifications about medium and high-risk systems?', 'The Ministry of Science and Technology', 'Providers classify systems and notify it.', [
        ['The Ministry of Tourism', 'It is not the notified ministry.'],
        ['The Bank for Foreign Trade', 'It is a bank.'],
        ['No ministry', 'Notification is required.'],
      ]),
      mc('What must a foreign supplier of high-risk AI maintain in Vietnam?', 'A legal point of contact', 'This helps regulators reach foreign suppliers.', [
        ['A factory', 'A legal point of contact is required.'],
        ['A newspaper', 'It is not required.'],
        ['Nothing', 'A contact point is required.'],
      ]),
      mc('What did Decree 142/2026/ND-CP do?', 'Gave first implementing detail for the law', 'It took effect on 1 May 2026.', [
        ['Repealed the AI law', 'It implements the law.'],
        ['Banned all AI', 'It does not ban AI.'],
        ['Created a tax', 'It is an implementing decree.'],
      ]),
      mc('What is a regulatory sandbox in the law?', 'A controlled setting to test AI, which can reduce some obligations', 'It supports innovation under supervision.', [
        ['A beach', 'It is a legal tool.'],
        ['A fine', 'It is not a penalty.'],
        ['A ban', 'It is not a ban.'],
      ]),
      tf('Existing AI systems must comply immediately on 1 March 2026 with no transition period.', false, 'This is not correct as stated.', 'Transitional periods of 12 or 18 months are reported.'),
      tf('The law applies to foreign organisations that deploy AI in Vietnam.', true, 'It applies to Vietnamese and foreign organisations alike.', 'It applies to foreign organisations too.'),
      wtask({
        prompt: 'In about 60–90 words, explain how a company would apply Vietnam’s risk tiers to a new AI product and where to find more detail.',
        scenario: 'A company plans to launch an AI credit scoring tool in Vietnam.',
        starter: 'The company should first classify the product ',
        minWords: 55,
        checklist: ['Mentions classification and tiers', 'Mentions notification or duties', 'Mentions decrees or lists'],
        modelAnswer: 'The company should first classify the product into the high, medium or low risk tier before use. If it is medium or high risk it must notify the Ministry of Science and Technology, and a high-risk tool would need duties such as conformity assessment, logging, human oversight and incident reporting. Much of the detail is in decrees and lists of high-risk systems, so the company should check the current decree text and any transition period.',
        groups: [
          ['class', 'Classification', ['classif', 'tier', 'risk', 'high', 'medium'], 25, 'You mentioned classification and tiers.', 'Mention classification into tiers.'],
          ['duty', 'Notification or duties', ['notify', 'notif', 'oversight', 'conformity', 'logging', 'incident'], 30, 'You mentioned notification or duties.', 'Mention notification or high-risk duties.'],
          ['decree', 'Decrees', ['decree', 'list', 'transition', 'check'], 25, 'You mentioned decrees or checking detail.', 'Say where to find detail.'],
        ],
      }),
    ],
  },
};
