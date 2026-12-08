import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Add conversation memory and middleware, then test, observe and secure a LangChain application.',
  modules: {
    9: {
      summary: 'Memory, middleware and streaming.',
      sessions: [{
        t: 'Conversations that continue and runs you can control',
        s: 'Persist state with a checkpointer and thread id, and use middleware.',
        md: `
## Short-term memory
An agent can remember a conversation if it has a **checkpointer** that saves its state, and each call names a **thread**.
\`\`\`python
from langchain.agents import create_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="openai:gpt-5.4",
    tools=[],
    system_prompt="You are a helpful tutor.",
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": "student-42"}}
agent.invoke({"messages": [{"role": "user", "content": "My name is Mei."}]}, config)
reply = agent.invoke({"messages": [{"role": "user", "content": "What is my name?"}]}, config)
print(reply["messages"][-1].content)
\`\`\`
- The **thread_id** separates conversations. A different id starts a fresh history.
- \`InMemorySaver\` forgets everything when the program stops. Production apps use a **database-backed** checkpointer.
- Never share a thread id between different users.

## Long conversations
Every message you resend costs tokens and eventually exceeds the **context window**. Options: summarise old messages, trim them, or store only what matters.

## Middleware
**Middleware** hooks into the agent loop (before or after the model call, around tool calls) to change behaviour without rewriting the agent. Built-in middleware includes:
| Middleware | Use |
| --- | --- |
| SummarizationMiddleware | Condense older messages when a conversation gets long |
| HumanInTheLoopMiddleware | Pause for a person to approve or reject risky tool calls |
| PII-redaction middleware | Mask sensitive data before it reaches the model |

\`\`\`python
from langchain.agents.middleware import HumanInTheLoopMiddleware

agent = create_agent(
    model="openai:gpt-5.4",
    tools=[send_refund],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"send_refund": True})],
    checkpointer=InMemorySaver(),
)
\`\`\`
Human approval needs a checkpointer, because the run must **pause and resume**. Middleware names and options are updated often, so confirm them in the current documentation.

## Streaming to a user interface
Use \`agent.stream(..., stream_mode="updates")\` for step-by-step progress, or message streaming for token-by-token text, so the interface feels responsive.
`,
        q: [
          mc('What does thread_id do in an agent run config?', 'It identifies one conversation so its saved history can be resumed', 'Different ids keep conversations separate.', [
            ['It sets the model temperature', 'Temperature is a model parameter.'],
            ['It encrypts the key', 'It has nothing to do with keys.'],
            ['It chooses the OpenAI region', 'It does not select a region.'],
          ]),
          mc('Why use HumanInTheLoopMiddleware for a send_refund tool?', 'A person can approve or reject a risky action before it runs', 'Side effects that cost money need approval.', [
            ['It makes the refund faster', 'Approval adds a pause.'],
            ['It removes the need for authorization checks', 'You still need your own checks.'],
            ['It stores the API key', 'It does not handle keys.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Testing, observability and safety.',
      sessions: [{
        t: 'Make it testable, visible and safe',
        s: 'Test without calling the API, trace runs, and handle keys, cost and prompt injection.',
        md: `
## Test the code around the model
LLM output varies, so test in layers.
1. **Unit-test tools and helpers** as ordinary functions. They are deterministic.
2. **Replace the model with a fake** in tests so they are fast, free and repeatable. LangChain provides fake chat models such as \`GenericFakeChatModel\` in \`langchain_core.language_models.fake_chat_models\`.
3. **Run evaluations** with a set of example inputs and checks against the real model, less often (for example before a release), and compare scores between versions.

\`\`\`python
def test_get_order_status():
    assert "A-1001" in get_order_status.invoke({"order_id": "A-1001"})
\`\`\`

## Observability with LangSmith
**LangSmith** records each run as a **trace**: prompts, tool calls, outputs, latency and token use. Tracing is switched on with environment variables (for example \`LANGSMITH_TRACING=true\` and a LangSmith API key). Traces help you debug a bad answer, compare changes and find slow steps. Traces may contain user data, so apply your privacy rules to them. LangSmith is a separate service with its own account and pricing.

## Cost and speed
- Set \`max_tokens\`, \`timeout\` and \`max_retries\`.
- Send **less context**: summarise, retrieve fewer chunks, trim messages.
- Use **smaller models** for easy steps.
- **Cache** repeated answers where appropriate.
- Log \`usage_metadata\` and set **budget alerts** in your provider account.

## Safety checklist
| Risk | Defence |
| --- | --- |
| Leaked key | Environment variables, .gitignore, rotate if exposed |
| Prompt injection | Treat user and retrieved text as untrusted; limit tools; require approval for side effects |
| Excess permissions | Least-privilege tools and credentials |
| Private data | Redact before sending; respect who may see what |
| Wrong answers | Ground answers in sources, show citations, allow human review |
| Runaway cost | Limits on tokens, loops and request rates per user |

## Keep it current
LangChain and model names change. Pin your package versions, read the release notes before upgrading, and check docs.langchain.com when something in this course no longer matches.

*Authored draft course text. Not an official LangChain or OpenAI product.*
`,
        q: [
          mc('Why use a fake chat model in unit tests?', 'Tests become fast, free and repeatable', 'A fake model returns fixed outputs without calling the API.', [
            ['It makes the real model smarter', 'A fake does not improve the real model.'],
            ['It encrypts test data', 'It does not encrypt anything.'],
            ['It is required by Python', 'Python does not require it.'],
          ]),
          mc('What does prompt injection mean?', 'Untrusted text, such as a document or user message, tries to give the model new instructions', 'Models can follow instructions hidden in the data they read.', [
            ['Adding a longer system prompt', 'That is ordinary prompt writing.'],
            ['Pip installing a package', 'That is installation.'],
            ['Streaming tokens quickly', 'That is streaming.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Using LangChain in Real Applications',
    tasks: [
      mc('What does InMemorySaver do when the program stops?', 'Its saved conversation state is lost', 'It stores state in memory only.', [
        ['It writes everything to a permanent database', 'That would need a database-backed checkpointer.'],
        ['It uploads the state to LangSmith automatically', 'It does not do that.'],
        ['It keeps the state for exactly 24 hours', 'There is no such rule.'],
      ]),
      mc('Which is the best first test for a tool function?', 'Call it directly as an ordinary function and check the output', 'Tools are deterministic code.', [
        ['Only test it through the live model', 'That is slower, costly and less repeatable.'],
        ['Skip tests because LangChain tests it', 'Your tool code is your responsibility.'],
        ['Ask the model whether it works', 'A model cannot verify your code.'],
      ]),
      mc('What does a LangSmith trace record?', 'The steps of a run, such as prompts, tool calls, outputs, latency and token use', 'Traces help debugging and comparison.', [
        ['Only your API key', 'Keys must never be recorded.'],
        ['Only the Python version', 'A trace records the run steps.'],
        ['Nothing, it is just a logo', 'It is an observability service.'],
      ]),
      mc('Which step lowers runaway cost?', 'Setting max_tokens, timeouts and per-user rate limits', 'Limits cap usage.', [
        ['Removing all logging', 'You need logs to track usage.'],
        ['Always using the largest model', 'That usually raises cost.'],
        ['Letting agents loop without a limit', 'That risks high cost.'],
      ]),
      tf('Traces may contain user data, so privacy rules apply to them.', true, 'Prompts and outputs in traces can include personal data.', 'Treat trace data like any other user data.'),
      tf('It is safe to give a RAG agent powerful tools without safeguards because retrieved documents are trusted.', false, 'This is not correct as stated.', 'Retrieved text is untrusted and can contain injected instructions, so limit tools and require approval for side effects.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, write a pre-launch checklist for a LangChain support agent that can look up orders and issue refunds. Cover keys, permissions, approvals, testing and cost control.',
        scenario: 'You will launch the agent to real customers next week.',
        starter: 'Before launch I would confirm the following. ',
        minWords: 70,
        checklist: ['Key stored in an environment variable', 'Least-privilege tools and approval for refunds', 'Tests with a fake model and evaluation questions', 'Limits and monitoring for cost'],
        modelAnswer: 'Before launch I would confirm the following. The OpenAI key lives in an environment variable and is not in the repository. The lookup tool is read-only, and the refund tool uses least privilege and requires human approval through middleware. I would unit-test the tools, run the agent tests with a fake model, and evaluate a set of real example questions against the live model. I would test prompt injection cases, enable tracing with privacy rules, and set max_tokens, timeouts, per-user rate limits and a budget alert. Finally I would pin the package versions and keep a rollback plan.',
        rubric: { criteria: [
          crit('key', 'Keys', 'Keeps keys safe.', 15, [
            K.any('key', ['environment variable', 'not in the repository', 'secret', 'rotate'], 'You covered key safety.', 'Say the key lives in an environment variable.'),
          ]),
          crit('perm', 'Permissions and approval', 'Uses least privilege and approval.', 30, [
            K.any('perm', ['least privilege', 'approval', 'human', 'read-only', 'permission'], 'You covered permissions and approval.', 'Mention least privilege and approval for refunds.'),
          ]),
          crit('test', 'Testing', 'Plans tests.', 20, [
            K.any('test', ['fake model', 'unit-test', 'evaluate', 'evaluation', 'test'], 'You planned testing.', 'Mention unit tests with a fake model and evaluation.'),
          ]),
          crit('cost', 'Cost control', 'Limits cost.', 15, [
            K.any('cost', ['max_tokens', 'timeout', 'rate limit', 'budget', 'limits'], 'You covered cost control.', 'Mention token limits, rate limits or a budget alert.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
