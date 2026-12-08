import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Work with messages and model parameters, stream and batch calls, write prompt templates and return validated structured output.',
  modules: {
    3: {
      summary: 'Messages, parameters and streaming.',
      sessions: [{
        t: 'Talking to a chat model properly',
        s: 'Use message types, set parameters, stream and batch.',
        md: `
## Messages
Chat models take a list of **messages**. Each message has a **role** and **content**.

| Message | Role | Purpose |
| --- | --- | --- |
| SystemMessage | system | Sets behaviour and rules |
| HumanMessage | user | What the person says |
| AIMessage | assistant | What the model replied (may include tool calls) |
| ToolMessage | tool | The result of a tool call |

\`\`\`python
from langchain.messages import SystemMessage, HumanMessage

messages = [
    SystemMessage("You are a concise teaching assistant."),
    HumanMessage("What is idempotency?"),
]
response = model.invoke(messages)
\`\`\`
You can also pass dictionaries such as \`{"role": "user", "content": "Hi"}\`.

## The model has no memory
Each \`invoke\` is independent. To continue a conversation, **you send the earlier messages again**. (Agents with a checkpointer do this for you; see Unit 5.)

## Parameters
Pass settings when you create the model:
\`\`\`python
model = init_chat_model(
    "openai:gpt-5.4",
    temperature=0,     # lower is more consistent; some models restrict this setting
    max_tokens=400,    # cap the reply length
    timeout=30,        # seconds
    max_retries=2,     # automatic retries for transient failures
)
\`\`\`
Chat models retry some failed requests automatically with exponential backoff. Supported parameters differ by model, so check the provider documentation if a setting is rejected.

## Streaming
\`stream\` returns pieces as they are generated, so users see text sooner.
\`\`\`python
for chunk in model.stream("Write a haiku about caching."):
    print(chunk.text, end="", flush=True)
\`\`\`

## Batch
\`batch\` runs several inputs concurrently:
\`\`\`python
answers = model.batch(["Define REST.", "Define OpenAPI."])
\`\`\`

## Reading usage
\`response.usage_metadata\` normally lists input, output and total tokens, which you can log to track cost.
`,
        q: [
          mc('Does a chat model remember the previous invoke call by itself?', 'No, you must send earlier messages again, or use an agent with persistence', 'Each model call is independent.', [
            ['Yes, it stores everything forever', 'The model object does not keep conversation history.'],
            ['Yes, but only for 5 minutes', 'There is no such built-in timer.'],
            ['Yes, if you set temperature to 0', 'Temperature controls randomness, not memory.'],
          ]),
          mc('What does stream give you compared with invoke?', 'Chunks of the reply as they are generated', 'Streaming lets the user see text sooner.', [
            ['A cheaper price per token', 'Streaming does not change the price.'],
            ['A guaranteed correct answer', 'Correctness is not affected.'],
            ['A saved conversation history', 'Streaming does not save history.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Prompt templates and structured output.',
      sessions: [{
        t: 'Reusable prompts and data you can trust',
        s: 'Compose a template with a model and return a validated Pydantic object.',
        md: `
## Prompt templates
A **prompt template** has placeholders that you fill at run time.
\`\`\`python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "You explain API design to {audience}."),
    ("human", "{question}"),
])
\`\`\`

## Composing with the pipe
LangChain objects called **runnables** can be joined with \`|\`:
\`\`\`python
chain = prompt | model
reply = chain.invoke({"audience": "beginners", "question": "What is a status code?"})
print(reply.content)
\`\`\`
A chain has the same methods as a model (\`invoke\`, \`stream\`, \`batch\`).

## Structured output
Free text is hard for programs to use. Ask for **structured output** by giving a schema, here a **Pydantic** model:
\`\`\`python
from pydantic import BaseModel, Field

class Ticket(BaseModel):
    title: str = Field(description="Short summary")
    priority: str = Field(description="low, medium or high")
    needs_human: bool

structured = model.with_structured_output(Ticket)
ticket = structured.invoke("Customer says payments fail every time since this morning.")
print(ticket.priority)
\`\`\`
The result is a **Ticket object**, validated against the schema. Field descriptions guide the model.

## Limits of structure
- The schema forces the **shape**, not the **truth**. A model can fill a field with a wrong value.
- **Validate** important values again in your code (allowed values, ranges).
- Use **enums or Literal types** for fixed choices instead of free strings.
- Handle failures: if parsing or validation fails, retry or ask for a correction.

## In agents
An agent can return structured data too, by passing a schema as \`response_format\` to \`create_agent\`; the validated object is in \`result["structured_response"]\`.

## Prompt-writing habits
Be specific, give the role and the format, include an example when the format is tricky, and **test** with several inputs, including odd ones.
`,
        q: [
          mc('What does prompt | model create?', 'A chain (runnable) that fills the prompt and then calls the model', 'The pipe joins runnables so output of one is input of the next.', [
            ['A bitwise OR of two strings', 'In LangChain the pipe composes runnables.'],
            ['A file on disk', 'It creates an object in memory.'],
            ['A new API key', 'It has nothing to do with keys.'],
          ]),
          mc('What is a key limit of structured output?', 'The schema forces the shape of the answer, not its truth', 'Values still need validation.', [
            ['It cannot return booleans', 'Booleans are supported.'],
            ['It only works with temperature set to 1', 'It is not tied to that setting.'],
            ['It deletes unknown fields from your prompt', 'It does not edit your prompt.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Models, Prompts and Structured Output',
    tasks: [
      mc('Which message type sets the behaviour and rules for the model?', 'SystemMessage', 'The system role carries instructions.', [
        ['HumanMessage', 'It carries what the person says.'],
        ['AIMessage', 'It carries the model’s reply.'],
        ['ToolMessage', 'It carries a tool result.'],
      ]),
      mc('What is the purpose of max_retries on a chat model?', 'It allows automatic retries of transient failures', 'Retries use backoff for temporary errors.', [
        ['It limits how many words the user can type', 'It controls request retries.'],
        ['It stores previous messages', 'Retries do not store history.'],
        ['It sets the temperature', 'It is a separate parameter.'],
      ]),
      mc('Which method runs several inputs concurrently on a model?', 'batch', 'batch processes a list of inputs.', [
        ['stream', 'stream returns chunks of one reply.'],
        ['bind', 'bind attaches settings or tools.'],
        ['reset', 'It is not a model method.'],
      ]),
      mc('Why describe each field in a Pydantic schema used for structured output?', 'Descriptions guide the model about what to put in each field', 'Clear descriptions improve results.', [
        ['They are required by Python syntax', 'They are optional.'],
        ['They are used to encrypt the output', 'There is no encryption.'],
        ['They replace the need to validate', 'You should still validate important values.'],
      ]),
      tf('Structured output guarantees that every field value is factually correct.', false, 'This is not correct as stated.', 'The schema guarantees the shape only; the content can still be wrong, so validate important values.'),
      tf('A prompt template can contain placeholders filled in at run time.', true, 'Placeholders such as {question} are replaced when you invoke the chain.', 'Templates exist to be filled with values at run time.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, describe how you would turn a customer email into a validated support ticket using LangChain. Mention the prompt, the schema fields, the model call and what you validate in your own code afterwards.',
        scenario: 'Your support team receives thousands of emails and wants priority and category fields filled automatically.',
        starter: 'I would define a Pydantic schema for the ticket and ask the model to fill it. ',
        minWords: 70,
        checklist: ['A schema with named fields', 'A model call with structured output', 'A clear prompt', 'Validation or a fallback in your code'],
        modelAnswer: 'I would define a Pydantic schema for the ticket and ask the model to fill it. The schema has a short title, a category limited to a fixed set of values, a priority of low, medium or high, and a flag that says whether a human must review it, each with a description. I would write a clear system prompt that explains the categories, combine it with the email in a template, and call model.with_structured_output on the schema. In my own code I would check that the category is allowed, send low-confidence or odd cases to a person, retry if validation fails, and log the results for review.',
        rubric: { criteria: [
          crit('schema', 'Schema', 'Defines a schema with fields.', 25, [
            K.any('schema', ['pydantic', 'schema', 'fields', 'priority', 'category'], 'You described a schema.', 'Describe a Pydantic schema with fields.'),
          ]),
          crit('call', 'Model call', 'Uses structured output.', 25, [
            K.any('call', ['with_structured_output', 'structured', 'response_format'], 'You described structured output.', 'Mention with_structured_output.'),
          ]),
          crit('valid', 'Validation', 'Validates or falls back.', 30, [
            K.any('valid', ['validate', 'check', 'retry', 'review', 'fallback', 'human'], 'You described validation or a fallback.', 'Explain what you check or do when it fails.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
