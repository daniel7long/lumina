// Learning objectives per chapter. No outline was supplied for this course, so every objective is
// authored ("added") for this course. Each unit is one country or region and has one chapter.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
const unit = (n, title, objectives) => ({ n, title, modules: [mod(n, title, objectives)] });

export default [
  unit(1, 'Mainland China', ['Explain why China regulates AI through a stack of targeted rules rather than one AI law.', 'Describe filing, content labelling and the amended Cybersecurity Law.']),
  unit(2, 'Hong Kong SAR', ['Explain how Hong Kong governs AI without an AI statute.', 'Name the roles of the Privacy Commissioner, the Digital Policy Office and the financial regulators.']),
  unit(3, 'Macao SAR', ['Describe how Macao applies existing law to AI.', 'Summarise the government stance on avoiding excessive regulation.']),
  unit(4, 'Taiwan', ['Explain the purpose and structure of the AI Basic Act.', 'Describe the seven principles and who the competent authorities are.']),
  unit(5, 'Japan', ['Explain why the AI Promotion Act is a promotion law without penalties.', 'Describe the AI Strategy Headquarters, the AI Basic Plan and the soft-law guidelines.']),
  unit(6, 'South Korea', ['Describe the duties in the AI Basic Act for generative and high-impact AI.', 'Explain the enforcement grace period and the fine ceiling.']),
  unit(7, 'Singapore', ['Explain Singapore’s voluntary frameworks and testing tools.', 'Describe how existing law and sector regulators fill the gaps.']),
  unit(8, 'India', ['Describe India’s principle-based guidelines and why no AI statute was proposed.', 'Explain the synthetic-content labelling rules and data protection law.']),
  unit(9, 'Australia', ['Explain the National AI Plan decision on mandatory guardrails.', 'Describe the AI Safety Institute and how existing laws apply to AI.']),
  unit(10, 'New Zealand', ['Explain New Zealand’s light-touch approach.', 'Describe the AI Strategy, the guidance for businesses and regulators, and the debate about it.']),
  unit(11, 'Vietnam', ['Describe the three risk tiers in Vietnam’s Law on Artificial Intelligence.', 'Explain transitional periods and the role of implementing decrees.']),
  unit(12, 'Indonesia', ['Describe Indonesia’s ethics-first approach and the draft presidential regulations.', 'Explain how the personal data law already applies to AI.']),
  unit(13, 'Malaysia', ['Describe the voluntary governance guidelines and the National AI Office.', 'Explain the proposed AI Governance Bill and its status.']),
  unit(14, 'Thailand', ['Describe Thailand’s national strategy and the draft AI Act.', 'Explain why a draft law is not yet a binding rule.']),
  unit(15, 'Philippines', ['Describe the national AI strategy roadmaps.', 'Explain the status of AI bills and the laws that apply today.']),
  unit(16, 'Comparing the Region', ['Sort jurisdictions by regulatory approach.', 'Identify shared themes and a method for keeping up with changes.']),
];
