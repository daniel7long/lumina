import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Indonesia has no binding AI statute. It has ethics guidance, a personal data protection law and two draft presidential regulations on a national roadmap and AI ethics.',
  modules: {
    12: {
      summary: 'An ethics-first approach, with binding rules still pending.',
      sessions: [{
        t: 'Indonesia: ethics guidance and draft regulations',
        s: 'See what applies today and what is pending.',
        md: `
${STATUS_NOTE}

## What applies today
Indonesia has **no binding AI-specific statute**. Governance rests on:
- A **2023 ministerial circular on AI ethics** (Circular No. 9 of 2023), which sets expectations for electronic system operators.
- The **Personal Data Protection Law (UU PDP)**, which binds AI systems that process personal data, including some localisation and cross-border transfer rules.
- Existing electronic information and sector rules.

## The pending regulations
The Ministry of Communication and Digital Affairs (Komdigi), led by Minister Meutya Hafid, has worked on **two presidential regulations (Perpres)**:
- a **National AI Roadmap 2026–2029**, which sets strategic direction, with reported targets such as 20 million AI-literate citizens by 2029,
- an **AI ethics regulation**, reported to sort AI into three risk tiers with duties by class, and framed by the government as carrying no sanctions of its own.

The roadmap was first expected in 2025, then in early 2026. Reports in the second half of 2026 say drafting was complete, but as of October 2026 sources still describe both as **awaiting the President's signature** and not in force.

## Reading the pattern
Indonesia prefers a **compliance-by-design** approach through a roadmap and ethics rules before any dedicated statute. The gap is that AI is already used in government while the governing regulation remains unsigned.

## Common traps
- Treating drafts as law.
- Forgetting the personal data law, which is binding now.
`,
        q: [
          mc('As of late 2026, what is the status of Indonesia’s AI roadmap and ethics regulations?', 'Draft presidential regulations awaiting signature', 'Sources describe them as not yet in force.', [
            ['In force as a statute', 'They are described as pending.'],
            ['Repealed', 'They are pending, not repealed.'],
            ['Never drafted', 'Drafting was reported as complete.'],
          ]),
          mc('Which binding law already applies to AI that processes personal data?', 'The Personal Data Protection Law (UU PDP)', 'It applies whatever the technology.', [
            ['The AI Roadmap Perpres', 'It is a draft.'],
            ['The AI Basic Act', 'That is a Korean law.'],
            ['None', 'UU PDP applies.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 12 assessment · Indonesia',
    tasks: [
      mc('Which ministry has led the drafting of the AI regulations?', 'The Ministry of Communication and Digital Affairs (Komdigi)', 'Minister Meutya Hafid has spoken about the timetable.', [
        ['The Ministry of Defence only', 'Komdigi led the work.'],
        ['The central bank', 'It is a different body.'],
        ['The courts', 'Courts do not draft Perpres.'],
      ]),
      mc('What period does the draft National AI Roadmap cover?', '2026 to 2029', 'It sets strategic direction.', [
        ['1990 to 2000', 'It covers 2026 to 2029.'],
        ['2030 to 2050', 'It covers 2026 to 2029.'],
        ['One week', 'It is a multi-year roadmap.'],
      ]),
      mc('What does a 2023 ministerial circular provide?', 'AI ethics expectations for electronic system operators', 'It is guidance, not a statute.', [
        ['A criminal code', 'It is an ethics circular.'],
        ['A tax rate', 'It is not tax law.'],
        ['A trade agreement', 'It is domestic guidance.'],
      ]),
      mc('How is the draft ethics regulation reported to classify AI?', 'Into three risk tiers', 'With harm-mitigation duties by class.', [
        ['Into twenty tiers', 'Three tiers are reported.'],
        ['By colour', 'By risk.'],
        ['Not at all', 'It is reported to use tiers.'],
      ]),
      tf('Indonesia’s AI presidential regulations were in force as of October 2026.', false, 'This is not correct as stated.', 'Sources still described them as awaiting signature.'),
      tf('The Personal Data Protection Law is binding on AI systems that handle personal data.', true, 'It is a binding law.', 'It binds such systems.'),
      wtask({
        prompt: 'In about 60–90 words, explain why Indonesia’s drafts do not yet bind companies, and what a company should do meanwhile.',
        scenario: 'A company in Jakarta uses AI to profile customers.',
        starter: 'The drafts do not yet bind companies because ',
        minWords: 55,
        checklist: ['Says drafts are unsigned', 'Names the personal data law', 'Suggests following ethics guidance'],
        modelAnswer: 'The drafts do not yet bind companies because the presidential regulations on the roadmap and AI ethics have not been signed or issued as law. Meanwhile, the company must comply with the Personal Data Protection Law when profiling customers, and it should follow the 2023 ethics circular and prepare for the likely risk tiers by documenting risks, keeping human oversight and watching for the final regulation.',
        groups: [
          ['draft', 'Unsigned drafts', ['draft', 'unsigned', 'not signed', 'pending', 'not in force', 'awaiting'], 25, 'You said the drafts are not in force.', 'Say the regulations are drafts not yet signed.'],
          ['pdp', 'Personal data law', ['personal data', 'uu pdp', 'pdp'], 30, 'You named the personal data law.', 'Name the personal data law.'],
          ['ethics', 'Ethics guidance', ['ethics', 'circular', 'prepare', 'risk', 'oversight'], 25, 'You mentioned ethics guidance or preparation.', 'Mention ethics guidance or preparation.'],
        ],
      }),
    ],
  },
};
