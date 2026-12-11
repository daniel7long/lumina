// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") for this course.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'What an Agent Is', modules: [
    mod(1, 'The Agent Loop and When to Use One', ['Define an agent and tell it apart from a workflow.', 'Decide when a plain program or a single model call is the better choice.']),
    mod(2, 'Tools and Function Calling', ['Describe a tool with a name, description and parameter schema.', 'Validate arguments and return errors the model can act on.']),
  ] },
  { n: 2, title: 'Context and Memory', modules: [
    mod(3, 'Context Engineering', ['Treat the context window as a budget.', 'Trim, summarise and retrieve context just in time.']),
    mod(4, 'Memory and State', ['Separate short-term context from long-term memory.', 'Store and recall facts safely.']),
  ] },
  { n: 3, title: 'Patterns and Protocols', modules: [
    mod(5, 'Workflow Patterns', ['Recognise prompt chaining, routing, parallelisation, orchestrator-workers and evaluator-optimiser.', 'Choose the simplest pattern that works.']),
    mod(6, 'Multiple Agents, MCP and A2A', ['Compare handoffs and agents used as tools.', 'Explain what MCP and A2A standardise.']),
  ] },
  { n: 4, title: 'Evaluation and Reliability', modules: [
    mod(7, 'Evaluating Agents', ['Separate outcome checks from trajectory checks.', 'Build a small regression set and read its results.']),
    mod(8, 'Observability, Cost and Failure Handling', ['Trace runs and set step and cost budgets.', 'Retry safely and make actions idempotent.']),
  ] },
  { n: 5, title: 'Security and Engineering Practice', modules: [
    mod(9, 'Securing Agents', ['Explain prompt injection and the main OWASP agentic risks.', 'Apply least privilege and human approval.']),
    mod(10, 'Agentic Engineering in Practice', ['Work with coding agents using specs, tests and review.', 'Check a system is ready for production.']),
  ] },
];
