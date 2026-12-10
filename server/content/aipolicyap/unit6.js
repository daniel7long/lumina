import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'South Korea has a binding AI Basic Act in force since 22 January 2026, with notice and labelling duties, high-impact AI duties, a compute threshold and a fines grace period.',
  modules: {
    6: {
      summary: 'A binding framework law with transparency, safety and high-impact AI duties.',
      sessions: [{
        t: 'South Korea: the AI Basic Act',
        s: 'Learn the duties, the compute threshold and the grace period.',
        md: `
${STATUS_NOTE}

## The law
The **Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust**, called the **AI Basic Act**, was passed in December 2024 and promulgated in January 2025. It and its **Enforcement Decree** came into force on **22 January 2026**. The Ministry of Science and ICT (MSIT) administers it. Commentators describe it as the first comprehensive AI law in Asia.

## What it requires
- **Notice**: tell users in advance when a product or service runs on **high-impact AI** or **generative AI**.
- **Labelling**: mark AI-generated output in the way the rules set out.
- **High-impact AI**: AI that can significantly affect life, safety or fundamental rights in areas such as health, hiring, credit and energy. Operators must assess in advance whether their AI is high-impact, and have extra duties such as risk management and explanation measures.
- **Very large models**: safety duties apply to models trained with at least **10^26 floating-point operations** of cumulative compute.
- **Foreign providers**: those above set thresholds must appoint a **domestic representative**.

## Fines and the grace period
Administrative fines are capped at **KRW 30 million**. MSIT announced a **grace period of at least one year**, during which fact-finding investigations and fines are generally deferred, except for serious harm. The earliest it can end is 22 January 2027. Commentary notes that the grace period is ministry policy, not a provision of the Act.

## Updates to watch
Secondary rules and amendments continued to change in 2026, and amendment bills were reported pending in the National Assembly.

## Common traps
- Reading the grace period as "the law does not apply yet". The duties are in force.
- Mixing up high-impact AI with the very-large-model compute threshold.
`,
        q: [
          mc('When did the Korean AI Basic Act and its Enforcement Decree come into force?', '22 January 2026', 'Both took effect on this date.', [
            ['21 January 2025', 'That is when the Act was promulgated.'],
            ['26 December 2024', 'That is when it was passed.'],
            ['22 January 2027', 'That is the earliest end of the grace period.'],
          ]),
          mc('What is the maximum administrative fine in the Act?', 'KRW 30 million', 'Fines are capped at this amount, and are generally deferred in the grace period.', [
            ['No fines exist', 'The Act sets a fine ceiling.'],
            ['KRW 30 billion', 'The ceiling is 30 million, not billion.'],
            ['Unlimited fines', 'There is a cap.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 6 assessment · South Korea',
    tasks: [
      mc('Which ministry administers the AI Basic Act?', 'The Ministry of Science and ICT (MSIT)', 'MSIT administers the Act and runs the support desk.', [
        ['The Ministry of Tourism', 'It does not administer the Act.'],
        ['The Bank of Korea', 'It is a central bank.'],
        ['The courts', 'MSIT administers it.'],
      ]),
      mc('What must operators do before offering a product that uses generative or high-impact AI?', 'Notify users in advance', 'Notice is one of the transparency duties.', [
        ['Nothing', 'There are notice duties.'],
        ['Publish the source code', 'Source code publication is not required.'],
        ['Ask each user to pay a fee', 'This is not a duty described.'],
      ]),
      mc('What does the 10^26 FLOPs figure refer to?', 'A cumulative compute threshold for very large models with extra safety duties', 'Models at or above the threshold have additional duties.', [
        ['The maximum fine', 'The fine ceiling is KRW 30 million.'],
        ['The number of users', 'It is about training compute.'],
        ['A speed limit', 'It is a threshold, not a speed limit.'],
      ]),
      mc('Who may need a domestic representative?', 'Foreign providers above the set thresholds', 'This helps regulators reach large foreign providers.', [
        ['Every Korean citizen', 'It concerns foreign providers.'],
        ['Only banks', 'Thresholds, not sectors, decide.'],
        ['Nobody', 'The rule exists.'],
      ]),
      tf('The one-year grace period means the AI Basic Act duties are not yet in force.', false, 'This is not correct as stated.', 'The duties are in force. The grace period only defers fact-finding and most fines.'),
      tf('The grace period of at least one year is described as ministry policy rather than a provision of the Act.', true, 'Commentary describes it as ministry policy.', 'It is described as ministry policy.'),
      wtask({
        prompt: 'In about 60–90 words, explain to a foreign app developer what the Korean AI Basic Act expects, and what the grace period does and does not change.',
        scenario: 'A foreign developer offers a generative AI app to users in Korea.',
        starter: 'The AI Basic Act expects the developer to ',
        minWords: 55,
        checklist: ['Mentions notice or labelling', 'Explains the grace period', 'Mentions a foreign representative or high-impact AI'],
        modelAnswer: 'The AI Basic Act expects the developer to tell users in advance that the app uses generative AI and to label AI-generated output. If its AI is high-impact or the company is large enough, extra duties and a domestic representative may apply. The grace period of at least one year defers fact-finding and most fines, but it does not remove the duties, so the developer should comply now and not wait for enforcement.',
        groups: [
          ['notice', 'Notice or labelling', ['notice', 'notify', 'label', 'inform'], 25, 'You mentioned notice or labelling.', 'Mention notice or labelling duties.'],
          ['grace', 'Grace period', ['grace period', 'defer', 'fines', 'duties remain', 'still'], 30, 'You explained the grace period.', 'Explain what the grace period does.'],
          ['rep', 'Other duties', ['representative', 'high-impact', 'high impact', 'foreign'], 25, 'You mentioned another duty.', 'Mention a representative or high-impact AI.'],
        ],
      }),
    ],
  },
};
