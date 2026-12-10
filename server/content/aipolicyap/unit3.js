import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Macao has no AI-specific law. The government applies existing data and cybersecurity law and has said it wants to avoid excessive regulation.',
  modules: {
    3: {
      summary: 'Existing law, government guidance and a cautious stance on new rules.',
      sessions: [{
        t: 'Macao: existing law and a cautious stance',
        s: 'See what applies today and what officials have said.',
        md: `
${STATUS_NOTE}

## No AI-specific law
Legal commentary describes **no specific AI legislation** in the Macao Special Administrative Region. This chapter reflects less published material than larger jurisdictions, so treat it as a starting point.

## What applies today
- **Personal Data Protection Act (Law No. 8/2005)**: governs personal data processing, including by AI tools.
- **Cybersecurity Law (Law No. 13/2019)**: duties for operators of critical infrastructure, including reporting cybersecurity incidents to the competent authority.
- The **Basic Law**, the **Civil Code** privacy provisions and sector rules, for example in finance.

## Government stance
The Secretary for Administration and Justice said in 2026 that Macao intends to avoid "excessive regulation" of AI that could hinder its development. The government reported that its internal AI platform covered 28 public departments and about 5,000 registered users by the end of February 2026.

## Legislators are asking questions
Members of the Legislative Assembly submitted written questions in 2026 asking for an AI regulatory system and about data leaks and AI "hallucinations". The Personal Data Protection Bureau replied that it is closely watching AI-related privacy challenges and will support suitable approaches. The administration and public service bureau said it deploys AI models in the government cloud and issues AI guidance to departments when suitable.

## Reading the pattern
Macao is closer to a **wait-and-apply-existing-law** model. Legislative planning is done through two-year medium-term plans, so any future AI legislation would follow that process.

## Common traps
- Saying "no AI law" means no duties. Data protection and cybersecurity law still apply.
- Assuming the position will not change. Questions to the government show active debate.
`,
        q: [
          mc('Which Macao law governs personal data processing, including by AI tools?', 'The Personal Data Protection Act (Law No. 8/2005)', 'It applies to personal data whatever the tool.', [
            ['The AI Act of 2026', 'No such AI statute is described.'],
            ['The Cybersecurity Law only', 'That law covers networks and critical infrastructure.'],
            ['No law applies', 'Existing law applies.'],
          ]),
          mc('What did a senior Macao official say about regulating AI?', 'The government wants to avoid excessive regulation that could hinder development', 'The stance is cautious about rigid controls.', [
            ['AI should be banned', 'No ban was proposed.'],
            ['A full AI Act will pass this month', 'No such timetable was given.'],
            ['AI is not used in government', 'The government reported wide internal use.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Macao SAR',
    tasks: [
      mc('How is AI mainly governed in Macao as of late 2026?', 'By existing law such as data protection and cybersecurity law, plus government guidance', 'No AI-specific legislation is described.', [
        ['By a dedicated AI Act', 'No dedicated AI Act is described.'],
        ['Only by international treaties', 'Local law applies.'],
        ['It is not governed at all', 'Existing laws and guidance apply.'],
      ]),
      mc('What does Law No. 13/2019 cover?', 'Cybersecurity, including duties for critical infrastructure operators', 'It covers protection of networks and systems.', [
        ['Personal data only', 'That is Law No. 8/2005.'],
        ['Copyright in paintings', 'It is a cybersecurity law.'],
        ['Tourism licences', 'It is not about tourism.'],
      ]),
      mc('How did legislators raise AI regulation in 2026?', 'Through written questions to the government', 'Several written questions asked for a regulatory system.', [
        ['By passing an AI Act', 'No AI Act was passed.'],
        ['By closing the Assembly', 'Nothing like this happened.'],
        ['By banning chatbots', 'No ban was described.'],
      ]),
      mc('How are future laws planned in Macao?', 'Through two-year medium-term legislative plans', 'Departments propose items and the plan is compiled.', [
        ['Only by emergency decree', 'The reply describes a regular planning process.'],
        ['By the courts alone', 'Legislation is planned by government and Assembly.'],
        ['By a global vote', 'Local process applies.'],
      ]),
      tf('Macao has a comprehensive AI-specific statute.', false, 'This is not correct as stated.', 'Commentary describes no specific AI legislation as of late 2026.'),
      tf('The Personal Data Protection Bureau said it is watching AI privacy challenges.', true, 'It said it closely follows them and will give advice.', 'The Bureau said it is watching them.'),
      wtask({
        prompt: 'In about 50–80 words, explain what a company using an AI tool on customer data in Macao should still comply with, even though there is no AI law.',
        scenario: 'A firm in Macao uses an AI tool on customer records.',
        starter: 'Even without an AI law, the firm must comply with ',
        minWords: 45,
        checklist: ['Names data protection law', 'Mentions cybersecurity or other law', 'Notes rules may change'],
        modelAnswer: 'Even without an AI law, the firm must comply with the Personal Data Protection Act, which covers how customer data is collected and used by any tool. If it runs critical infrastructure, the Cybersecurity Law also applies. It should follow any sector rules and government guidance, and keep watching, because legislators have asked for AI rules and the position could change.',
        groups: [
          ['pdpa', 'Data protection law', ['personal data', 'data protection', 'pdpa', '8/2005'], 35, 'You named the data protection law.', 'Name the Personal Data Protection Act.'],
          ['other', 'Other law', ['cybersecurity', 'sector', 'civil code', '13/2019'], 25, 'You named another law.', 'Mention cybersecurity or sector rules.'],
          ['change', 'May change', ['change', 'watch', 'legislat', 'future', 'monitor'], 20, 'You noted that rules may change.', 'Note that the position may change.'],
        ],
      }),
    ],
  },
};
