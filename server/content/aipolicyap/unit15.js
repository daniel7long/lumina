import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'The Philippines has national AI strategy roadmaps and the Data Privacy Act, while several AI bills remain pending in Congress.',
  modules: {
    15: {
      summary: 'Roadmaps and privacy law today, bills still pending.',
      sessions: [{
        t: 'Philippines: roadmaps and pending bills',
        s: 'See what is policy, what is law and what is only a bill.',
        md: `
${STATUS_NOTE}

## No AI law yet
Sources as of late 2026 say the Philippines has **no AI-specific law**. Many AI bills have been filed, and in 2026 many were being consolidated in the 20th Congress. Commentators warn that anyone describing the Philippines as "having AI regulation" may be describing a bill, not a law.

## Strategy and institutions
- The Department of Trade and Industry (DTI) launched a National AI Roadmap in May 2021. Its update, the **National AI Strategy Roadmap 2.0 (NAISR 2.0)**, was launched in July 2024 with support from the Asian Development Bank. It adds generative AI, data governance and ethics, and it supports a **Center for AI Research**.
- Sources describe a **National AI Strategy for the Philippines (NAIS-PH)** approved in 2025, though sources differ on its exact status, so verify it.
- The Department of Science and Technology and other bodies have announced further proposals, including a unified strategy framework.

## What binds today
The **Data Privacy Act of 2012** applies to personal data used in AI. Sector rules also apply, including rules on elections and labour that sources mention. These are not a general AI regime.

## The bills
Bills would create an AI development and regulation framework or an AI development authority. One such bill was filed in June 2026 and referred to a House committee. Bills lapse at the end of each Congress and must be refiled, so a bill is only a proposal.

## Common traps
- Counting a bill number as a law.
- Treating a roadmap as binding. It sets direction and funding.
`,
        q: [
          mc('As of late 2026, does the Philippines have an AI-specific law?', 'No, several AI bills were pending', 'Roadmaps and the Data Privacy Act are the main instruments.', [
            ['Yes, passed in 2012', 'The 2012 law is the Data Privacy Act.'],
            ['Yes, passed in 2024', 'The 2024 item is a roadmap.'],
            ['It banned AI', 'No ban was described.'],
          ]),
          mc('What is NAISR 2.0?', 'The National AI Strategy Roadmap 2.0, launched in July 2024', 'It updates a 2021 roadmap.', [
            ['A binding AI statute', 'It is a roadmap.'],
            ['A court', 'It is a strategy.'],
            ['A tax', 'It is a strategy.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 15 assessment · Philippines',
    tasks: [
      mc('Which department launched the National AI Roadmap in 2021?', 'The Department of Trade and Industry', 'It also launched NAISR 2.0 in 2024.', [
        ['The Bureau of Customs', 'It was DTI.'],
        ['The Supreme Court', 'It was DTI.'],
        ['The Senate', 'It was DTI.'],
      ]),
      mc('Which existing law applies to personal data used in AI?', 'The Data Privacy Act of 2012', 'It is the main binding data law.', [
        ['The AI Development Authority Act', 'That is a bill, not a law.'],
        ['The Basic Plan', 'That is a Japanese instrument.'],
        ['None', 'The Data Privacy Act applies.'],
      ]),
      mc('What happens to bills at the end of a Congress?', 'They lapse and must be refiled', 'So a filed bill is only a proposal.', [
        ['They automatically become law', 'They lapse.'],
        ['They are sent to the Supreme Court', 'They lapse.'],
        ['They are published as roadmaps', 'They lapse.'],
      ]),
      mc('Why is a roadmap not the same as a law?', 'It sets direction and funding but does not create enforceable duties', 'A law needs to pass through the legislature.', [
        ['Roadmaps are always fines', 'They are not fines.'],
        ['Roadmaps are illegal', 'They are valid policy.'],
        ['They are the same thing', 'They differ.'],
      ]),
      tf('NAISR 2.0 is a binding statute passed by Congress.', false, 'This is not correct as stated.', 'It is a DTI roadmap, not a statute.'),
      tf('A bill described as an AI regulation act is law once it is filed.', false, 'This is not correct as stated.', 'A filed bill is a proposal until passed and signed.'),
      wtask({
        prompt: 'In about 60–90 words, explain what is policy, what is law and what is only a bill in the Philippines.',
        scenario: 'A news article says "the Philippines regulates AI".',
        starter: 'In the Philippines the policy part is ',
        minWords: 55,
        checklist: ['Names a roadmap or strategy', 'Names a binding law', 'Names bills as proposals'],
        modelAnswer: 'In the Philippines the policy part is the national AI roadmaps, such as NAISR 2.0, which set direction and support research. The binding law that applies today is the Data Privacy Act, plus some sector rules. The AI regulation acts are only bills in Congress, so they are proposals until passed and signed. The article is therefore misleading if it suggests an AI-specific law already exists.',
        groups: [
          ['pol', 'Policy', ['roadmap', 'strategy', 'naisr', 'policy'], 25, 'You named the roadmap or strategy.', 'Name the roadmap or strategy.'],
          ['law', 'Binding law', ['data privacy act', 'privacy', 'binding', 'law'], 30, 'You named a binding law.', 'Name the Data Privacy Act.'],
          ['bill', 'Bills', ['bill', 'proposal', 'congress', 'pending'], 25, 'You described bills as proposals.', 'Describe the bills as pending proposals.'],
        ],
      }),
    ],
  },
};
