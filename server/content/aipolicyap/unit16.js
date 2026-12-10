import { mc, tf } from '../builder.js';
import { wtask, STATUS_NOTE } from './common.js';

export default {
  summary: 'Compare the region by approach: binding framework laws, layered targeted rules, light-touch existing law, and pending bills. Learn shared themes and how to keep up.',
  modules: {
    16: {
      summary: 'Four approaches and common themes across the region.',
      sessions: [{
        t: 'Comparing Asia-Pacific approaches',
        s: 'Sort jurisdictions and spot shared themes.',
        md: `
${STATUS_NOTE}

## Four broad approaches
1. **Binding comprehensive or framework law in force**: South Korea (AI Basic Act, 22 January 2026) and Vietnam (Law on AI, 1 March 2026) have risk-based duties. Taiwan's AI Basic Act (14 January 2026) is a framework law without penalties. Japan's AI Promotion Act is a promotion law without penalties.
2. **Layered targeted rules**: mainland China regulates by technology and use, with filing, labelling and amended cybersecurity law.
3. **Light-touch existing law plus guidance**: Singapore, Hong Kong, Macao, Australia, New Zealand and India lean on existing law, voluntary frameworks and, in some places, specific binding rules such as India's synthetic media labelling.
4. **Pending bills or drafts**: Malaysia, Thailand, Indonesia and the Philippines are at consultation, draft or bill stage.

These groups are simplifications. Some jurisdictions combine features, and positions change.

## Shared themes
- **Transparency and labelling** of AI-generated content (China, Korea, India).
- **Risk-based tiers** (Korea, Vietnam, and proposals in Malaysia, Thailand and Indonesia).
- **Existing personal data law** as the binding base almost everywhere.
- **Sandboxes, safety institutes and testing tools** to support innovation.
- **Extraterritorial reach** for foreign providers, often with a local representative.
- **Grace periods and transition** as a way to phase in duties.

## Keeping up
1. Note the **date** of every source.
2. Separate **binding** from **voluntary**, and **in force** from **draft**.
3. Use the **official gazette or regulator page** as the source of truth.
4. Re-check before acting, because this area moves fast.

## Not covered
This course does not cover every Asia-Pacific jurisdiction. For example, it does not include several South Asian and Pacific island states.
`,
        q: [
          mc('Which pair has risk-based binding AI laws in force as of 2026?', 'South Korea and Vietnam', 'Their laws took effect in January and March 2026.', [
            ['Macao and New Zealand', 'They have no AI-specific statute.'],
            ['Malaysia and Thailand', 'They have drafts or bills.'],
            ['Australia and the Philippines', 'They have no AI Act.'],
          ]),
          mc('What is the best way to check whether a rule is binding?', 'Check the date and the official source, and separate in force from draft', 'News headlines often blur this difference.', [
            ['Trust any headline', 'Headlines can blur drafts and laws.'],
            ['Assume everything is voluntary', 'Some rules are binding.'],
            ['Use a blog from years ago', 'Sources must be current.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 16 assessment · Comparing the Region',
    tasks: [
      mc('Which jurisdiction regulates AI mainly through a stack of targeted measures?', 'Mainland China', 'It has rules by technology and use.', [
        ['New Zealand', 'It is light-touch.'],
        ['Thailand', 'It has a draft.'],
        ['Macao', 'It uses existing law.'],
      ]),
      mc('Which pair is at the draft or bill stage as of late 2026?', 'Malaysia and Thailand', 'Malaysia has a bill awaiting tabling and Thailand a draft Act.', [
        ['South Korea and Vietnam', 'They have laws in force.'],
        ['Japan and Taiwan', 'They have enacted laws.'],
        ['China and India', 'They have binding rules.'],
      ]),
      mc('Which theme appears across several jurisdictions?', 'Labelling of AI-generated content', 'China, Korea and India all have such duties.', [
        ['A ban on all AI', 'No jurisdiction here bans AI.'],
        ['No data protection law', 'Data protection law is the binding base nearly everywhere.'],
        ['Identical laws everywhere', 'Laws differ.'],
      ]),
      mc('Why should you separate in force from draft?', 'A draft may change or never pass, so it creates no binding duty', 'Only law in force binds.', [
        ['Drafts always become law unchanged', 'Drafts can change.'],
        ['Drafts are more binding than laws', 'They are not binding.'],
        ['There is no difference', 'There is a difference.'],
      ]),
      tf('The four approach groups in this chapter are exact and never overlap.', false, 'This is not correct as stated.', 'They are simplifications, and some jurisdictions combine features.'),
      tf('This course covers every Asia-Pacific jurisdiction.', false, 'This is not correct as stated.', 'It covers fifteen jurisdictions and leaves others out.'),
      wtask({
        prompt: 'In about 70–100 words, choose two jurisdictions from the course, compare their approaches and say which duties are binding in each.',
        scenario: 'A manager wants a two-minute comparison before a regional launch.',
        starter: 'Comparing the two jurisdictions, ',
        minWords: 60,
        checklist: ['Names two jurisdictions', 'Compares approaches', 'Says what is binding'],
        modelAnswer: 'Comparing the two jurisdictions, South Korea and Singapore, shows two approaches. South Korea has a binding AI Basic Act with notice, labelling and high-impact AI duties, although fines are deferred during a grace period. Singapore has no AI statute and relies on voluntary frameworks and testing tools such as AI Verify, with binding duties coming from the Personal Data Protection Act and sector rules. For a regional launch, the team would need compliance work in Korea and good-practice documentation in Singapore.',
        groups: [
          ['names', 'Names jurisdictions', ['korea', 'singapore', 'china', 'japan', 'taiwan', 'vietnam', 'india', 'australia', 'new zealand', 'hong kong', 'macao', 'malaysia', 'thailand', 'indonesia', 'philippines'], 25, 'You named jurisdictions.', 'Name two jurisdictions.'],
          ['comp', 'Compares approaches', ['whereas', 'while', 'binding', 'voluntary', 'light-touch', 'draft', 'framework', 'compare'], 30, 'You compared the approaches.', 'Compare the approaches.'],
          ['bind', 'Binding duties', ['binding', 'in force', 'law', 'act', 'duties'], 25, 'You said what is binding.', 'Say what is binding in each.'],
        ],
      }),
    ],
  },
};
