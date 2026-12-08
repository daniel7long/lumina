import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Give a model tools, then build and debug an agent with create_agent.',
  modules: {
    5: {
      summary: 'Writing tools.',
      sessions: [{
        t: 'Functions a model can call',
        s: 'Define tools with the tool decorator and understand how the model chooses them.',
        md: `
## What a tool is
A **tool** is a function the model may ask your program to run. The model never runs code itself: it returns a **tool call** (a name and arguments), your program runs the function, and the **result** goes back to the model.

## The @tool decorator
\`\`\`python
from langchain.tools import tool

@tool
def get_order_status(order_id: str) -> str:
    """Look up the shipping status of an order by its id."""
    # In a real app, call your database or API here.
    return f"Order {order_id} is out for delivery."
\`\`\`

LangChain builds the tool from your function:
- The **name** is the function name.
- The **description** is the **docstring**. This is what the model reads to decide when to use the tool, so write it clearly.
- The **argument schema** comes from the **type hints**.

You can test a tool like any function:
\`\`\`python
print(get_order_status.invoke({"order_id": "A-1001"}))
print(get_order_status.name, get_order_status.description)
\`\`\`

## How the model uses tools
\`\`\`python
model_with_tools = model.bind_tools([get_order_status])
msg = model_with_tools.invoke("Where is order A-1001?")
print(msg.tool_calls)   # a list of {name, args, id}
\`\`\`
The model returns a **tool call**. Something must run it and send back a **ToolMessage**. An **agent** (next session) does that loop for you.

## Tool design rules
1. **One clear purpose** per tool, with a precise name.
2. A docstring that says **what it does, what the inputs mean and when to use it**.
3. **Typed, simple arguments.**
4. Return **short, useful text or data**, not a giant dump.
5. **Handle errors** and return a helpful message the model can use.
6. Apply **least privilege**: a tool that deletes data is far riskier than one that reads it.
7. **Never trust arguments blindly.** Validate them as you would input from a user, because the model may be influenced by untrusted text.

## Side effects need approval
For tools that spend money, send messages or change records, require **human approval** (LangChain has middleware for this) or keep them out of reach of the model.
`,
        q: [
          mc('Where does LangChain take a tool’s description from when you use @tool?', 'The function’s docstring', 'The model reads the docstring to decide when to call the tool.', [
            ['The file name of the module', 'The file name is not used.'],
            ['The OPENAI_API_KEY value', 'Keys are secrets and unrelated to descriptions.'],
            ['The model name string', 'That selects the model, not the tool description.'],
          ]),
          mc('Who actually runs the function when a model makes a tool call?', 'Your program', 'The model only requests the call.', [
            ['The model, inside OpenAI’s servers, using your code', 'The model cannot execute your functions.'],
            ['The user’s browser automatically', 'Nothing runs in the browser by itself.'],
            ['LangSmith', 'LangSmith observes runs; it does not execute your tools.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Building agents with create_agent.',
      sessions: [{
        t: 'The agent loop in a few lines',
        s: 'Create and invoke an agent, then read its messages to debug it.',
        md: `
## What an agent does
An **agent** repeats a loop: the model reads the messages, **decides** whether to call a tool, the tool runs, the result is added to the messages, and the model decides again. It stops when the model replies **without** a tool call (or a limit is reached).

## create_agent
\`\`\`python
from langchain.agents import create_agent
from langchain.tools import tool

@tool
def get_order_status(order_id: str) -> str:
    """Look up the shipping status of an order by its id."""
    return f"Order {order_id} is out for delivery."

agent = create_agent(
    model="openai:gpt-5.4",          # a string or a chat model object
    tools=[get_order_status],
    system_prompt="You are a polite support assistant. Use tools for order questions.",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Where is order A-1001?"}]}
)
print(result["messages"][-1].content)
\`\`\`

The input is a **dict with a messages list**, and the output has the **full list** of messages.

## Reading the trace
\`\`\`python
for m in result["messages"]:
    print(type(m).__name__, getattr(m, "tool_calls", None) or m.content)
\`\`\`
A typical run looks like this:
| Step | Message | What it shows |
| --- | --- | --- |
| 1 | HumanMessage | The question |
| 2 | AIMessage with tool_calls | The model chose get_order_status |
| 3 | ToolMessage | The function result |
| 4 | AIMessage | The final answer |

If the answer is wrong, check **which tool was called, with what arguments, and what came back**. Most bugs are a vague docstring, a missing tool or bad tool output.

## Streaming progress
\`\`\`python
for step in agent.stream(
    {"messages": [{"role": "user", "content": "Where is order A-1001?"}]},
    stream_mode="updates",
):
    print(step)
\`\`\`

## Controls
- **system_prompt** shapes behaviour and can say when to use tools.
- A **recursion limit** stops runaway loops; you can set it in the run config.
- **Middleware** (Unit 5) adds approvals, summarising and more.
- **response_format** returns structured data.

## When not to use an agent
If the steps are **fixed and known**, a plain function or a chain is simpler, cheaper and more predictable. Use an agent when the model must **choose** what to do next.
`,
        q: [
          mc('What is the input format for agent.invoke in LangChain 1.x?', 'A dict with a "messages" list', 'The agent state holds a list of messages.', [
            ['A single plain string only', 'The agent expects a dict with messages.'],
            ['A path to a Python file', 'The input is data, not a file path.'],
            ['An SQL query', 'The agent is not a database client.'],
          ]),
          mc('An agent gives a wrong order status. What should you inspect first?', 'The message list: which tool was called, with which arguments, and what it returned', 'The trace shows where the reasoning or data went wrong.', [
            ['Only the final answer', 'The trace explains how the answer was produced.'],
            ['The monitor brightness', 'This is irrelevant.'],
            ['The Python version of the browser', 'Browsers are not involved.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Tools and Agents',
    tasks: [
      mc('What does the type hint on a tool argument provide?', 'The argument schema the model uses to build the call', 'Hints define argument names and types.', [
        ['The tool’s price', 'There is no price.'],
        ['A password', 'Type hints are not credentials.'],
        ['A log file', 'Hints do not create logs.'],
      ]),
      mc('When does an agent stop its loop?', 'When the model replies without requesting a tool, or a limit is reached', 'The loop continues while there are tool calls.', [
        ['After exactly one tool call', 'It can call tools several times.'],
        ['Never, it always runs forever', 'Limits and final answers end it.'],
        ['When the user closes the terminal only', 'It normally ends on its own.'],
      ]),
      mc('Which tool is riskiest to give a model without approval?', 'A tool that sends payments', 'Side effects that spend money need approval.', [
        ['A tool that returns the current time', 'It is read-only and harmless.'],
        ['A tool that reads a public page', 'It is read-only.'],
        ['A tool that converts units', 'It has no side effects.'],
      ]),
      mc('Which is the best use for a plain function instead of an agent?', 'A workflow whose steps are fixed and known in advance', 'Fixed workflows do not need the model to choose.', [
        ['An open-ended research task with unknown steps', 'This is where an agent can help.'],
        ['A task where tools must be chosen dynamically', 'Dynamic choice fits an agent.'],
        ['A task that needs the model to plan', 'Planning fits an agent.'],
      ]),
      tf('The model executes your Python tool function itself.', false, 'This is not correct as stated.', 'The model only requests a tool call; your program runs the function and returns the result.'),
      tf('A clear docstring improves how well the model chooses a tool.', true, 'The docstring is the description the model reads.', 'Vague docstrings lead to wrong or missed tool calls.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, design a tool for an agent that answers questions about library loans. Give the tool name, its arguments, a docstring, what it returns, and one safety rule.',
        scenario: 'Members ask the assistant when their books are due.',
        starter: 'I would create a tool called get_due_dates. ',
        minWords: 70,
        checklist: ['A clear tool name', 'Typed arguments', 'A docstring that says what it does and when', 'A safety rule such as read-only or checking the member id'],
        modelAnswer: 'I would create a tool called get_due_dates. It takes one typed argument, member_id as a string, and returns a short list of book titles with their due dates. The docstring says: Look up the due dates of a member’s active loans; use it when the member asks when books are due. The tool is read-only, so it cannot change any loan. For safety, the program checks that the member id belongs to the signed-in user instead of trusting the value the model supplies, and it returns a clear message if there are no loans or if the lookup fails, so the agent can answer without guessing.',
        rubric: { criteria: [
          crit('name', 'Name and arguments', 'Names the tool and its arguments.', 25, [
            K.any('name', ['get_', 'tool called', 'member_id', 'argument', 'takes'], 'You named the tool and arguments.', 'Give the tool name and typed arguments.'),
          ]),
          crit('doc', 'Docstring', 'Says what it does and when to use it.', 25, [
            K.any('doc', ['docstring', 'look up', 'use it when', 'description'], 'You described the docstring.', 'Include a docstring that says what and when.'),
          ]),
          crit('safe', 'Safety', 'States a safety rule.', 30, [
            K.any('safe', ['read-only', 'validate', 'check', 'least privilege', 'belongs to', 'approval'], 'You stated a safety rule.', 'Add a safety rule such as read-only or validating the id.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
