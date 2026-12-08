import { buildCourse } from '../builder.js';
import data from '../data/langchain.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const langchainCourse = buildCourse({
  prefix: 'lcin',
  meta: {
    title: 'LangChain in Use',
    subtitle: 'Build working LLM apps and agents with LangChain v1 in Python.',
    description:
      'A hands-on course on building LLM applications with LangChain 1.x in Python, using the OpenAI API. Learn how the LangChain packages fit together, call chat models with init_chat_model, write prompts and get structured output, give a model tools and run it as an agent with create_agent, build retrieval-augmented generation with embeddings and a vector store, and prepare an app for real use with memory, middleware, streaming, testing and safe handling of API keys. LangChain changes quickly: this course targets the 1.x release line (2026), so check the official documentation at docs.langchain.com for current details and model names. This is not an official LangChain product and is not affiliated with or endorsed by LangChain, Inc. or OpenAI. The material is authored draft text that needs expert review. Each unit ends with an assessment rated from A+ to C.',
    category: 'Computer Science & Programming',
    level: 'Intermediate',
    coverTheme: 'violet',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
