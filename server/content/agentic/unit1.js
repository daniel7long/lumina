import { mc, tf } from '../builder.js';
import { wtask } from './common.js';

export default {
  summary: 'An agent is a model that decides its own next step, uses tools and loops until done. Learn the loop, when not to use it, and how to define tools the model can call safely.',
  modules: {
    1: {
      summary: 'The loop, workflows versus agents, and when a simpler design wins.',
      sessions: [{
        t: 'The agent loop',
        s: 'Build the smallest possible agent and see where it can go wrong.',
        md: `
## What an agent is
An **AI agent** is a system where a language model decides what to do next, calls **tools** to act on the world, reads the results and repeats until the task is done or something stops it. The model chooses the path. That is the difference from a **workflow**, where your code fixes the steps in advance and the model only fills in parts.

| | Workflow | Agent |
| --- | --- | --- |
| Who picks the next step | Your code | The model |
| Predictable | Yes | Less so |
| Good for | Known, repeatable steps | Open-ended tasks with unknown steps |
| Cost and latency | Lower | Higher, and variable |

## The loop in code
The plain Python below uses a **scripted stand-in model**, so it runs with no API key. A real agent replaces \`fake_model\` with a call to a model API.

\`\`\`python
def run_agent(model, tools, task, max_steps=5):
    messages = [{"role": "user", "content": task}]
    for step in range(max_steps):
        reply = model(messages)
        messages.append(reply)
        if reply["tool_call"] is None:
            return reply["content"], step + 1
        call = reply["tool_call"]
        result = tools[call["name"]](**call["args"])
        messages.append({"role": "tool", "content": str(result)})
    return "stopped: step limit", max_steps

script = iter([
    {"content": "", "tool_call": {"name": "get_temp", "args": {"city": "Paris"}}},
    {"content": "Paris is 12 C today.", "tool_call": None},
])
def fake_model(messages):
    return next(script)
def get_temp(city):
    return {"Paris": 12}[city]
tools = {"get_temp": get_temp}
print(run_agent(fake_model, tools, "Weather in Paris?"))

def stuck_model(messages):
    return {"content": "", "tool_call": {"name": "get_temp", "args": {"city": "Paris"}}}
print(run_agent(stuck_model, tools, "Weather in Paris?", max_steps=3))
\`\`\`
Output:
\`\`\`text
('Paris is 12 C today.', 2)
('stopped: step limit', 3)
\`\`\`
The second call shows why **every loop needs a limit**. A model that keeps calling the same tool would otherwise run forever and spend money.

## When not to build an agent
Start with the simplest thing that works: one model call, then a fixed workflow, and only then an agent. Agents add cost, delay and new ways to fail, because errors can compound over many steps. Choose an agent when the steps cannot be known in advance and a wrong step can be undone or checked.

## Common traps
- Using an agent for a task a short script handles reliably.
- No step, time or cost limit.
- Letting the agent act with no way to check its work.
`,
        q: [
          mc('What mainly separates an agent from a workflow?', 'In an agent the model decides the next step', 'In a workflow your code fixes the path in advance.', [
            ['An agent never uses tools', 'Tool use is central to agents.'],
            ['A workflow always uses a bigger model', 'Model size does not define the difference.'],
            ['An agent has no loop', 'The loop is the core of an agent.'],
          ]),
          mc('Why does the sample loop have max_steps?', 'To stop a model that keeps calling tools without finishing', 'Without a limit it could run forever and cost money.', [
            ['To make the model smarter', 'A limit does not change model quality.'],
            ['Because Python needs it', 'It is a design choice for safety.'],
            ['To hide errors', 'It makes failure visible.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Describe tools clearly, validate arguments and return errors the model can use.',
      sessions: [{
        t: 'Tools and function calling',
        s: 'Turn a function into a tool the model can call and handle bad calls.',
        md: `
## A tool is a described function
In **function calling**, you give the model a list of tools. Each has a **name**, a plain-language **description** and a **parameter schema**, usually JSON Schema. The model replies with a tool name and arguments. **Your code runs the tool**; the model never runs it.

\`\`\`text
name:        get_temp
description: Current temperature in Celsius for a city.
parameters:  { city: string (required) }
\`\`\`

## Write descriptions for the model
- Say what the tool does and when to use it.
- Name parameters clearly and say the format (for example "ISO date").
- Keep each tool small and focused. Many overlapping tools confuse the model.

## Never trust the arguments
Model output is untrusted input. Validate it, as you would a web form. Return failures **as results** so the model can correct itself.

\`\`\`python
def get_temp(city):
    return {"Paris": 12}[city]
tools = {"get_temp": get_temp}

def call_tool(tools, name, args):
    if name not in tools:
        return {"error": f"unknown tool {name}"}
    try:
        return {"result": tools[name](**args)}
    except TypeError as e:
        return {"error": f"bad arguments: {e}"}
    except KeyError as e:
        return {"error": f"not found: {e}"}

print(call_tool(tools, "get_temp", {"city": "Paris"}))
print(call_tool(tools, "get_temp", {"town": "Paris"}))
print(call_tool(tools, "get_temp", {"city": "Oslo"}))
print(call_tool(tools, "delete_all", {}))
\`\`\`
Output:
\`\`\`text
{'result': 12}
{'error': "bad arguments: get_temp() got an unexpected keyword argument 'town'"}
{'error': "not found: 'Oslo'"}
{'error': 'unknown tool delete_all'}
\`\`\`
Note the allowlist: a name that is not in \`tools\` is refused, so the model cannot invent a dangerous tool.

## With an SDK
The OpenAI Agents SDK lets you turn a Python function into a tool with a decorator. This snippet is illustrative and was **not run** here.

\`\`\`python
# not run
from agents import Agent, Runner, function_tool

@function_tool
def get_temp(city: str) -> str:
    """Current temperature in Celsius for a city."""
    return "12"

agent = Agent(name="Weather", instructions="Use tools to answer.", tools=[get_temp])
result = Runner.run_sync(agent, "Weather in Paris?")
print(result.final_output)
\`\`\`
Keep the key in the \`OPENAI_API_KEY\` environment variable, never in code.

## Common traps
- Running whatever tool name the model returns.
- Throwing an exception that ends the run, instead of returning an error the model can read.
- Vague descriptions such as "does stuff".
`,
        q: [
          mc('Who actually runs a tool in function calling?', 'Your application code', 'The model only asks for a call with arguments.', [
            ['The model itself', 'The model produces a request, not an execution.'],
            ['The user’s browser', 'Your code decides where tools run.'],
            ['The operating system automatically', 'Nothing runs unless your code runs it.'],
          ]),
          mc('Why return a tool error as a result instead of crashing?', 'The model can read it and try again with better arguments', 'This lets the loop recover.', [
            ['Errors should be hidden', 'Hidden errors cause silent failures.'],
            ['It makes the tool faster', 'Speed is not the reason.'],
            ['It avoids the need for validation', 'You still validate.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · What an Agent Is',
    tasks: [
      mc('Which is a workflow rather than an agent?', 'A fixed chain: summarise, then translate, then format', 'The code fixes every step.', [
        ['A model choosing among tools for an open task', 'That is agent behaviour.'],
        ['A loop where the model decides when it is done', 'That is agent behaviour.'],
        ['A model that plans its own steps', 'That is agent behaviour.'],
      ]),
      mc('What should you try first for a new task?', 'One model call, then a fixed workflow, and an agent only if needed', 'Simpler designs are cheaper and more predictable.', [
        ['A multi-agent system', 'It adds the most complexity.'],
        ['A custom model', 'That is rarely the first step.'],
        ['Whatever is newest', 'Choose by need, not novelty.'],
      ]),
      mc('What belongs in a tool definition?', 'A name, a description and a parameter schema', 'These let the model choose and call the tool correctly.', [
        ['The user’s password', 'Never put secrets in tool definitions.'],
        ['The full source code only', 'The model needs the interface, not the source.'],
        ['Nothing', 'Without a definition the model cannot call it.'],
      ]),
      mc('A model asks for a tool called delete_everything that you never defined. What should the code do?', 'Refuse it and return an error', 'Only allowlisted tools may run.', [
        ['Run it', 'This would execute arbitrary actions.'],
        ['Create it automatically', 'The model must not define your tools.'],
        ['Ignore the error and continue silently', 'Return a clear error instead.'],
      ]),
      tf('An agent loop needs a step limit.', true, 'A limit stops runaway loops and cost.', 'A limit is needed.'),
      tf('Model-produced tool arguments can be trusted without validation.', false, 'This is not correct as stated.', 'Treat them as untrusted input and validate them.'),
      wtask({
        prompt: 'In about 60–90 words, explain when you would choose a fixed workflow over an agent, and name two risks of using an agent.',
        scenario: 'A teammate wants an agent to rename files by a known pattern.',
        starter: 'I would choose a fixed workflow when ',
        minWords: 55,
        checklist: ['Says known steps favour a workflow', 'Names two risks', 'Mentions a limit or check'],
        modelAnswer: 'I would choose a fixed workflow when the steps are known and repeatable, as with renaming files by a pattern, because plain code is cheaper, faster and predictable. An agent adds cost and delay, and errors can compound over many steps, so it may take a wrong action. If an agent is used, it needs a step limit and a way to check its results before anything permanent happens.',
        groups: [
          ['known', 'Known steps', ['known', 'fixed', 'predictable', 'repeatable', 'pattern'], 25, 'You said known steps favour a workflow.', 'Say that known steps suit a workflow.'],
          ['risks', 'Two risks', ['cost', 'latency', 'delay', 'compound', 'wrong', 'error', 'unpredict'], 30, 'You named risks.', 'Name two risks of an agent.'],
          ['limit', 'Limit or check', ['limit', 'check', 'verify', 'review', 'budget'], 25, 'You mentioned a limit or check.', 'Mention a limit or a check.'],
        ],
      }),
    ],
  },
};
