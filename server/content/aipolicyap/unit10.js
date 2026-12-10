import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'New Zealand published its first AI Strategy in July 2025 and chose a deliberately light-touch, principles-based approach that relies on existing law.',
  modules: {
    10: {
      summary: 'A light-touch strategy with guidance, under public debate.',
      sessions: [{
        t: 'New Zealand: a light-touch strategy',
        s: 'Understand the strategy, the guidance and the debate.',
        md: `
${STATUS_NOTE}

## The strategy
On 8 July 2025 the government released New Zealand's first **AI Strategy**, led by the Ministry of Business, Innovation and Employment. Its aims are to lift AI adoption by businesses, especially small and medium enterprises, and by the public sector. Commentators noted that New Zealand was among the last OECD members to publish a national strategy.

## A light-touch approach
The strategy states a **light-touch, principles-based** approach. The government has said it will not introduce AI-specific legislation, and it relies on **existing law**, such as privacy law and consumer law, plus voluntary guidance. The strategy aligns with the **OECD AI Principles**, and the government says it will work with international partners on global rules.

## Guidance
- **Responsible AI Guidance for Businesses**, released with the strategy.
- A **Public Service AI Framework** for government agencies.
- **AI Guidance for Regulators**, reported as in force from 1 May 2026.

## The debate
In August 2026 the Human Rights Commission recommended a framework based on human rights and Te Tiriti o Waitangi, with Māori data sovereignty at its centre. Surveys cited in 2026 coverage suggest public appetite for stronger action. The government and the National Party have said they will stay with the light-touch strategy, while Labour has said it would replace it. Report these as positions, not outcomes.

## Reading the pattern
New Zealand shows a "reduce barriers and use existing law" approach. The risk is that existing law may not fit every AI harm.

## Common traps
- Saying New Zealand has no AI policy. It has a strategy and guidance.
- Treating campaign promises as law.
`,
        q: [
          mc('How would you describe New Zealand’s 2025 AI Strategy?', 'Light-touch and principles-based, relying on existing law', 'The government said it will not introduce AI-specific legislation.', [
            ['A strict AI Act with fines', 'No AI-specific legislation is planned.'],
            ['A ban on AI in schools', 'No ban is described.'],
            ['A treaty with Australia only', 'It is a domestic strategy.'],
          ]),
          mc('Which international principles does the strategy align with?', 'The OECD AI Principles', 'It also commits to working with international partners.', [
            ['The EU AI Act articles', 'It aligns with OECD principles.'],
            ['The Korean AI Basic Act', 'That is a Korean law.'],
            ['None', 'It aligns with the OECD AI Principles.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 10 assessment · New Zealand',
    tasks: [
      mc('When was New Zealand’s first AI Strategy released?', '8 July 2025', 'It was released under a Cabinet decision from July 2024.', [
        ['2 December 2025', 'That is Australia’s National AI Plan.'],
        ['1 May 2026', 'That is a reported date for guidance for regulators.'],
        ['7 August 2026', 'That is the date of a Human Rights Commission report.'],
      ]),
      mc('What did the Human Rights Commission recommend in August 2026?', 'A human rights and Te Tiriti-based framework for AI', 'It called for Māori data sovereignty to be central.', [
        ['Banning all chatbots', 'No ban was recommended.'],
        ['Copying the Chinese measures', 'No such recommendation was described.'],
        ['No oversight', 'It called for stronger oversight.'],
      ]),
      mc('Which guidance accompanied the strategy?', 'Responsible AI Guidance for Businesses', 'It supports voluntary good practice.', [
        ['The AI Verify toolkit', 'That is a Singapore tool.'],
        ['The DPDP Rules', 'That is Indian law.'],
        ['The HKMA circular', 'That is a Hong Kong item.'],
      ]),
      mc('What is a risk of a light-touch approach?', 'Existing law may not fit every AI harm', 'Critics ask whether protections keep pace.', [
        ['It makes AI illegal', 'It does not.'],
        ['It removes privacy law', 'Privacy law remains.'],
        ['It guarantees safety', 'No approach guarantees safety.'],
      ]),
      tf('New Zealand has said it will introduce AI-specific legislation.', false, 'This is not correct as stated.', 'The government has said it will not introduce AI-specific legislation.'),
      tf('A party promise to change the strategy if elected is the same as a law.', false, 'This is not correct as stated.', 'A promise is a position, not a law or policy in force.'),
      wtask({
        prompt: 'In about 60–90 words, describe New Zealand’s light-touch approach and give one argument for and one against it.',
        scenario: 'A student must summarise New Zealand’s AI policy for a class.',
        starter: 'New Zealand’s approach is light-touch because ',
        minWords: 55,
        checklist: ['Describes light-touch', 'Gives an argument for', 'Gives an argument against'],
        modelAnswer: 'New Zealand’s approach is light-touch because the 2025 AI Strategy relies on existing law and voluntary guidance and does not plan AI-specific legislation. An argument for it is that it reduces barriers and gives businesses confidence to adopt AI. An argument against it is that existing law may not cover every harm, and the Human Rights Commission has called for a stronger framework based on rights and Te Tiriti.',
        groups: [
          ['desc', 'Light-touch', ['light-touch', 'light touch', 'existing law', 'voluntary', 'guidance'], 25, 'You described the approach.', 'Describe the light-touch approach.'],
          ['pro', 'Argument for', ['barrier', 'confidence', 'adopt', 'innovation', 'flexib'], 25, 'You gave an argument for it.', 'Give one argument in favour.'],
          ['con', 'Argument against', ['gap', 'harm', 'human rights', 'stronger', 'against', 'not cover'], 30, 'You gave an argument against it.', 'Give one argument against.'],
        ],
      }),
    ],
  },
};
