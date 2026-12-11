import { buildCourse } from '../builder.js';
import data from '../data/agentic.js';
import u1 from './unit1.js';
import u2 from './unit2.js';
import u3 from './unit3.js';
import u4 from './unit4.js';
import u5 from './unit5.js';

export const agenticCourse = buildCourse({
  prefix: 'agen',
  meta: {
    title: 'Agentic Engineering and AI Agents',
    subtitle: 'Design, build, test and secure AI agents that use tools to get work done.',
    description:
      'A practical course on building AI agents. You learn the agent loop and when not to use one, how to describe and validate tools, how to manage context and memory, the main workflow and multi-agent patterns, how MCP and A2A fit in, how to evaluate and trace agents, how to control cost and failures, and how to secure them against prompt injection and over-broad access. The last module covers working with coding agents in a professional engineering process. The code samples are plain Python with a scripted stand-in model, so they run without any API key; where the OpenAI Agents SDK or the Responses API is shown, the snippet is marked as not run. Keys belong in environment variables, never in code. Tools, protocols and SDK versions change quickly, so check current documentation. The material is authored draft text that needs expert review, and the product and protocol names belong to their owners. Each module has a short session with quizzes and immediate feedback, and each unit ends with an assessment rated from A+ to C.',
    category: 'Computer Science & Programming',
    level: 'Intermediate',
    coverTheme: 'slate',
  },
  data,
  units: { 1: u1, 2: u2, 3: u3, 4: u4, 5: u5 },
});
