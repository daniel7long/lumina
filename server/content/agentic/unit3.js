import { mc, tf } from '../builder.js';
import { wtask } from './common.js';

export default {
  summary: 'Common workflow patterns, when several agents help, and the open protocols (MCP and A2A) that connect agents to tools and to each other.',
  modules: {
    5: {
      summary: 'Five building blocks and how to choose the simplest one.',
      sessions: [{
        t: 'Workflow patterns',
        s: 'Use routing, chaining and a check loop before reaching for autonomy.',
        md: `
## Five common patterns
Many "agent" problems are solved by a pattern with fixed structure.

1. **Prompt chaining**: split a task into steps, each using the previous output, with a check between steps.
2. **Routing**: classify the input, then send it to the right handler.
3. **Parallelisation**: run independent parts at the same time, or run the same task several times and compare.
4. **Orchestrator-workers**: a lead model splits an unpredictable task and delegates parts to workers, then merges results.
5. **Evaluator-optimiser**: one step produces a draft, another checks it, and the draft is revised until it passes or a limit is reached.

Pick the **simplest pattern that works**. Move toward more autonomy only when the task needs it.

## Routing and a check loop
\`\`\`python
def route(ticket):
    t = ticket.lower()
    if "refund" in t:
        return "billing"
    if "error" in t or "crash" in t:
        return "technical"
    return "general"

def improve_until_ok(draft, check, revise, max_rounds=3):
    for i in range(max_rounds + 1):
        problems = check(draft)
        if not problems:
            return draft, i
        if i == max_rounds:
            break
        draft = revise(draft, problems)
    return draft, max_rounds

check = lambda d: [] if len(d.split()) >= 6 else ["too short"]
revise = lambda d, p: d + " please"
print(route("I want a refund"), route("app crash on start"), route("hello"))
print(improve_until_ok("Thanks for writing to us", check, revise))
print(improve_until_ok("Hi", check, revise))
\`\`\`
Output:
\`\`\`text
billing technical general
('Thanks for writing to us please', 1)
('Hi please please please', 3)
\`\`\`
The last line shows the limit working: after three rounds the draft is still too short, and the loop stops anyway. In a real system you would then hand the case to a person.

## Common traps
- Using an orchestrator when routing would do.
- An evaluator loop with no round limit.
- Parallel steps that are not truly independent.
`,
        q: [
          mc('What does the routing pattern do?', 'Classifies the input and sends it to the right handler', 'It keeps each handler focused.', [
            ['Runs every handler at once', 'That is parallelisation.'],
            ['Rewrites the model weights', 'It does not.'],
            ['Removes tools', 'It does not.'],
          ]),
          mc('Why does the check loop have max_rounds?', 'So it stops even if the draft never passes', 'Then you can escalate to a person.', [
            ['To make drafts longer', 'The limit is about stopping.'],
            ['Because checks are free', 'Each round costs time and money.'],
            ['It has no purpose', 'It prevents infinite loops.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Handoffs, agents as tools, and the MCP and A2A protocols.',
      sessions: [{
        t: 'Multiple agents, MCP and A2A',
        s: 'Know when to split work across agents and what the protocols standardise.',
        md: `
## Why more than one agent?
Split work across agents when a single agent has too many tools, instructions grow too long, or parts need different permissions. Do not split just to look sophisticated: every extra agent adds calls, cost and places to fail.

## Two ways to connect agents
- **Handoff**: one agent passes control of the conversation to another, which then answers the user.
- **Agent as a tool**: a manager agent calls another agent like a function, gets its result and keeps control.

The OpenAI Agents SDK, for example, describes agents with instructions, tools, guardrails and handoffs, and offers handoffs and "agents as tools" for coordinating work.

\`\`\`python
AGENTS = {
    "triage": lambda m: ("handoff", "billing") if "refund" in m else ("answer", "How can I help?"),
    "billing": lambda m: ("answer", "Refund started."),
}

def run(message, start="triage"):
    current, trail = start, [start]
    for _ in range(3):
        kind, value = AGENTS[current](message)
        if kind == "answer":
            return value, trail
        current = value
        trail.append(current)
    return "loop limit", trail

print(run("I need a refund"))
print(run("hi"))
\`\`\`
Output:
\`\`\`text
('Refund started.', ['triage', 'billing'])
('How can I help?', ['triage'])
\`\`\`
The \`trail\` records who handled the request, which helps debugging. The loop limit stops two agents from handing a request back and forth forever.

## MCP and A2A
- The **Model Context Protocol (MCP)** standardises how an AI application connects to tools and context, using JSON-RPC messages between hosts, clients and servers. Servers can expose tools, resources and prompts. Anthropic donated MCP to the Agentic AI Foundation, a Linux Foundation directed fund, in December 2025. The current specification at the time of writing is dated 2026-07-28 and moves MCP toward a stateless design with a formal deprecation policy. Check the current version before you build.
- **Agent2Agent (A2A)** is a protocol for agents to discover each other and work together. It is reported to have reached version 1.0 in 2026, and it is younger and less proven in production than MCP.

Rule of thumb: **MCP connects an agent to tools and data; A2A connects agents to other agents.**

## Common traps
- Adding agents with no clear reason.
- Trusting a remote MCP server or agent without checking who runs it.
- Assuming protocol details stay fixed. They change.
`,
        q: [
          mc('What is the difference between a handoff and an agent used as a tool?', 'With a handoff control moves to another agent; with a tool the manager keeps control', 'The tool-style agent returns a result to the manager.', [
            ['They are the same thing', 'They differ in who keeps control.'],
            ['Handoffs never involve agents', 'They are between agents.'],
            ['Tools always need a human', 'Not necessarily.'],
          ]),
          mc('What does MCP mainly standardise?', 'How an AI application connects to tools and context', 'A2A covers agent-to-agent communication.', [
            ['How agents are paid', 'It does not cover payment.'],
            ['Only model training', 'It is about connections.'],
            ['Web page styling', 'It is unrelated.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Patterns and Protocols',
    tasks: [
      mc('Which pattern splits an unpredictable task and delegates parts to workers?', 'Orchestrator-workers', 'The lead model merges the workers’ results.', [
        ['Routing', 'Routing sends input to one handler.'],
        ['Prompt chaining', 'Chaining uses fixed sequential steps.'],
        ['Parallelisation of identical calls', 'That runs similar work at once.'],
      ]),
      mc('What does an evaluator-optimiser loop do?', 'Checks a draft and revises it until it passes or a limit is hit', 'It adds quality control.', [
        ['Deletes the draft', 'It revises.'],
        ['Runs without checks', 'The check is the core.'],
        ['Only routes tickets', 'That is routing.'],
      ]),
      mc('Which is a good reason to use more than one agent?', 'Parts of the task need different tools or permissions', 'Separation can limit access.', [
        ['It always lowers cost', 'Extra agents usually cost more.'],
        ['It removes the need for tests', 'Tests are still needed.'],
        ['It looks impressive', 'That is not a good reason.'],
      ]),
      mc('Which statement about MCP is accurate?', 'It connects AI applications to tools and context', 'It is an open protocol now under the Agentic AI Foundation.', [
        ['It replaces all APIs', 'It does not replace APIs.'],
        ['It is a model', 'It is a protocol.'],
        ['It only works offline', 'It is designed for connections.'],
      ]),
      tf('You should always prefer an orchestrator-workers design over routing.', false, 'This is not correct as stated.', 'Choose the simplest pattern that works.'),
      tf('Protocol versions can change, so you should check the current specification.', true, 'MCP uses dated spec versions that keep changing.', 'Check the current version.'),
      wtask({
        prompt: 'In about 60–90 words, explain the difference between MCP and A2A and give one risk of connecting to a remote server or agent.',
        scenario: 'A team wants its agent to use a third-party MCP server.',
        starter: 'MCP connects an agent to ',
        minWords: 55,
        checklist: ['Explains MCP', 'Explains A2A', 'Names a risk'],
        modelAnswer: 'MCP connects an agent to tools and data through a standard interface, while A2A lets agents discover and work with other agents. A risk of using a third-party server is that you cannot be sure what it does or who runs it, so its tool descriptions or outputs could contain malicious instructions or leak data. The team should review the server, limit its permissions and treat its output as untrusted.',
        groups: [
          ['mcp', 'Explains MCP', ['tools', 'data', 'context', 'standard'], 25, 'You explained MCP.', 'Explain that MCP connects agents to tools and data.'],
          ['a2a', 'Explains A2A', ['a2a', 'agent to agent', 'agents discover', 'other agents', 'agent-to-agent'], 25, 'You explained A2A.', 'Explain that A2A connects agents to other agents.'],
          ['risk', 'Names a risk', ['risk', 'malicious', 'untrusted', 'leak', 'trust', 'permission'], 30, 'You named a risk.', 'Name a risk of a remote server.'],
        ],
      }),
    ],
  },
};
