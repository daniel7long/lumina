import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'China regulates AI through a stack of targeted rules rather than one AI law: algorithms, deep synthesis, generative AI, content labelling, companion AI and the Cybersecurity Law.',
  modules: {
    1: {
      summary: 'A layered rulebook led by the Cyberspace Administration of China.',
      sessions: [{
        t: 'China: a stack of targeted rules',
        s: 'See how separate measures add up to a binding regime.',
        md: `
${STATUS_NOTE}

## No single AI law, but binding rules
Mainland China has no one comprehensive AI statute. Instead, regulators issue targeted measures, one subject at a time. The Cyberspace Administration of China (CAC) leads, often together with ministries such as industry and information technology, public security and the education and science ministries.

## The main layers
- **Recommendation algorithms (2022)** and **deep synthesis, meaning deepfakes (2023)**: earlier rules that set the pattern.
- **Interim Measures for the Management of Generative AI Services**: promulgated 10 July 2023 and effective 15 August 2023. They apply to public-facing generative AI services in mainland China, and public-facing services go through a CAC filing or registration process.
- **Measures for Labelling AI-Generated Synthetic Content**: effective 1 September 2025, with a mandatory national standard (GB 45438-2025). Generated text, images, audio, video and virtual scenes need **explicit labels** that people can see or hear, and **implicit labels** in file metadata.
- **Amended Cybersecurity Law**: adopted 28 October 2025 and effective 1 January 2026. Reports describe it as adding AI-related provisions and higher penalties.
- **Rules for human-like (companion) AI interaction services**: reported as effective from July 2026.

## Enforcement is real
Sources describe the CAC acting on labelling in 2026, for example by summoning company representatives and ordering rectification at several apps. The CAC also publishes batches of generative AI services that have completed filing.

## Reading the pattern
Chinese rules tend to be **specific to a technology or a use**, to put duties on **providers and platforms**, and to combine **content safety**, **data and security** and **transparency**. Foreign providers that serve people in mainland China can be covered.

## Common traps
- Treating "no AI law" as "no AI rules".
- Mixing up explicit labels (visible or audible) with implicit labels (metadata).
- Forgetting that other laws, such as data and personal information laws, also apply.
`,
        q: [
          mc('Which description best fits how mainland China regulates AI?', 'A stack of targeted measures from regulators rather than one AI law', 'Rules are issued by technology or use, such as generative AI and labelling.', [
            ['A single comprehensive AI statute', 'Mainland China does not have one comprehensive AI statute.'],
            ['Only voluntary guidelines', 'Several measures are binding, with filing and labelling duties.'],
            ['No rules at all until 2026', 'Binding AI-related measures date from 2022 onward.'],
          ]),
          mc('What are implicit labels under the labelling measures?', 'Labels embedded in the metadata of AI-generated files', 'Explicit labels are visible or audible; implicit ones sit in metadata.', [
            ['Visible watermarks only', 'Visible marks are explicit labels.'],
            ['A tax code on the file', 'Labels are about disclosing AI generation.'],
            ['A government license number', 'That is not what implicit labels are.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · Mainland China',
    tasks: [
      mc('Which body leads on most AI-specific measures in mainland China?', 'The Cyberspace Administration of China (CAC)', 'The CAC issues the measures, often with other agencies.', [
        ['The Bank of China', 'It is a bank, not the lead AI regulator.'],
        ['A single AI ministry created in 2026', 'No such single ministry is described here.'],
        ['The courts alone', 'Courts apply law, but rules come from regulators.'],
      ]),
      mc('When did the generative AI interim measures take effect?', '15 August 2023', 'They were promulgated on 10 July 2023 and took effect on 15 August 2023.', [
        ['1 September 2025', 'That is the date the labelling measures took effect.'],
        ['1 January 2026', 'That is the date the amended Cybersecurity Law took effect.'],
        ['10 July 2023', 'That is when they were promulgated, not when they took effect.'],
      ]),
      mc('The labelling measures require which two kinds of labels?', 'Explicit labels and implicit labels', 'Visible or audible labels, plus labels in metadata.', [
        ['Gold and silver labels', 'These are not label types.'],
        ['Government and private labels', 'The split is about how the label is shown.'],
        ['Text labels only', 'Labels cover text, images, audio, video and virtual scenes, in two kinds.'],
      ]),
      mc('Why should a foreign company check Chinese AI rules?', 'They can apply to providers that serve people in mainland China', 'Reach depends on serving users in China, not on where the company is based.', [
        ['They never apply to foreign firms', 'Foreign providers serving users in China can be covered.'],
        ['Only if the firm has a Chinese flag', 'Coverage depends on the service, not a flag.'],
        ['Only for printing services', 'The rules cover digital AI services.'],
      ]),
      tf('Mainland China has one comprehensive AI statute that replaced all earlier measures.', false, 'This is not correct as stated.', 'China uses a stack of targeted measures plus broader laws, not one AI statute.'),
      tf('The amended Cybersecurity Law took effect on 1 January 2026.', true, 'It was adopted on 28 October 2025 and took effect on 1 January 2026.', 'It took effect on 1 January 2026.'),
      wtask({
        prompt: 'In about 60–90 words, explain to a colleague why "China has no AI law" is misleading. Name at least two measures and say what one of them requires.',
        scenario: 'A colleague is planning to launch a chatbot for users in mainland China.',
        starter: 'It is misleading because China regulates AI through ',
        minWords: 55,
        checklist: ['Says rules are a stack of measures', 'Names two measures', 'States a requirement'],
        modelAnswer: 'It is misleading because China regulates AI through a stack of targeted measures rather than one statute. For example, the Interim Measures for Generative AI Services apply to public-facing services and involve filing with the regulator, and the labelling measures, effective in September 2025, require explicit and implicit labels on AI-generated content. The amended Cybersecurity Law also took effect in January 2026. So a chatbot for users in mainland China needs a compliance check against several binding rules, not an assumption that nothing applies.',
        groups: [
          ['stack', 'Stack of measures', ['stack', 'targeted', 'several', 'layer', 'measures'], 25, 'You explained that there are several measures.', 'Say that China uses a stack of targeted measures.'],
          ['named', 'Names measures', ['generative', 'labelling', 'labeling', 'cybersecurity', 'deep synthesis', 'algorithm'], 30, 'You named at least one measure.', 'Name specific measures.'],
          ['req', 'States a requirement', ['filing', 'label', 'explicit', 'implicit', 'register', 'security'], 25, 'You stated a requirement.', 'Say what a measure requires.'],
        ],
      }),
    ],
  },
};
