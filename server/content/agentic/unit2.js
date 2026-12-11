import { mc, tf } from '../builder.js';
import { wtask } from './common.js';

export default {
  summary: 'Agents run on limited context. Learn to budget it, to retrieve what you need just in time, and to keep memory separate from the model.',
  modules: {
    3: {
      summary: 'Context is a budget: what goes in, what is trimmed and what is fetched later.',
      sessions: [{
        t: 'Context engineering',
        s: 'Decide what the model sees on each step.',
        md: `
## The context window is a budget
Everything the model sees on a step, including instructions, tool definitions, past messages and tool results, sits in its **context window**, which has a limit. Long runs fill it. A fuller context is not always better: irrelevant text can distract the model, and every token costs money and time. **Context engineering** is choosing what goes in on each step.

## Practical moves
- **Keep instructions short and clear**, and put stable rules at the start.
- **Trim old turns** when the budget is tight, but keep the system message.
- **Summarise** older history into a few lines, and keep the original elsewhere.
- **Retrieve just in time**: keep identifiers or file paths in context and load the content only when needed, rather than pasting everything.
- **Shrink tool results**: return the fields the model needs, not a whole database row or web page.

## A trimming function
Real systems count tokens with the model's tokenizer. Here a word count stands in, so the idea is clear.

\`\`\`python
def estimate_tokens(text):
    return max(1, len(text.split()))

def fit_to_budget(messages, budget):
    kept, used = [], 0
    for m in reversed(messages[1:]):
        cost = estimate_tokens(m["content"])
        if used + cost > budget:
            break
        kept.append(m)
        used += cost
    return [messages[0]] + list(reversed(kept))

msgs = [{"role": "system", "content": "You are a support agent."}]
msgs += [{"role": "user", "content": f"message {i} " + "word " * 8} for i in range(5)]
trimmed = fit_to_budget(msgs, 25)
print(len(trimmed), [m["content"][:9] for m in trimmed])
\`\`\`
Output:
\`\`\`text
3 ['You are a', 'message 3', 'message 4']
\`\`\`
The system message stays, and the two newest messages fit the budget of 25. Dropping old turns blindly can lose a fact the task needs, so summarise or store key facts first.

## Common traps
- Pasting entire documents when a snippet would do.
- Trimming the system message or the user’s original goal.
- Never measuring how large the context really is.
`,
        q: [
          mc('Why can a bigger context hurt an agent?', 'Irrelevant text can distract the model and adds cost and delay', 'Choose what goes in, not just how much.', [
            ['The model refuses long inputs', 'Models accept inputs up to a limit.'],
            ['Tokens are free', 'Tokens cost money and time.'],
            ['It deletes tools', 'It does not.'],
          ]),
          mc('What does "retrieve just in time" mean?', 'Keep references in context and load the content only when needed', 'It saves context space.', [
            ['Load every document at the start', 'That wastes context.'],
            ['Never load documents', 'Content must be loaded when needed.'],
            ['Retrieve only at midnight', 'It means when needed, not a clock time.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Short-term context, long-term memory and state kept outside the model.',
      sessions: [{
        t: 'Memory and state',
        s: 'Store facts outside the model and recall only what is relevant.',
        md: `
## Models do not remember by themselves
A model only knows what is in its context on this call. **Memory** is something your system adds: it stores facts and puts the relevant ones back into context.

| Kind | What it is | Example |
| --- | --- | --- |
| Short-term | The current run’s messages and tool results | The last five turns |
| Long-term | Facts saved across runs | "User prefers metric units" |
| State | Structured data about the task | An order id, a step number |

Keep **state in your own data structures**, not only in the model’s prose, so you can check, log and restore it.

## A tiny memory store
Real systems often use embeddings and a vector search. This version matches shared words so you can see the shape.

\`\`\`python
class Memory:
    def __init__(self):
        self.notes = []
    def save(self, text):
        self.notes.append(text)
    def recall(self, query, k=2):
        words = set(query.lower().split())
        scored = sorted(self.notes, key=lambda n: -len(words & set(n.lower().split())))
        return [n for n in scored[:k] if words & set(n.lower().split())]

mem = Memory()
mem.save("User prefers metric units")
mem.save("User lives in Oslo")
mem.save("Order 17 was refunded")
print(mem.recall("which units does the user prefer"))
print(mem.recall("weather"))
\`\`\`
Output:
\`\`\`text
['User prefers metric units', 'User lives in Oslo']
[]
\`\`\`
The first query also returns a weaker match, because "user" is shared. Recall is approximate, so rank, cap the number returned and let the model ignore a poor match. The second query returns nothing, which is better than inventing a memory.

## Safe memory
- **Save only what is useful and permitted.** Do not store secrets or sensitive personal data without a clear reason and consent.
- **Treat memory as untrusted input**, because a poisoned entry can steer later runs.
- **Let users view and delete** what is stored about them.
- **Expire** facts that go stale.

## Common traps
- Saving everything, then recalling noise.
- Trusting a stored note as an instruction.
- Keeping task state only in the model’s text.
`,
        q: [
          mc('Where should structured task state such as an order id live?', 'In your own data structures, not only in the model’s text', 'You can then check, log and restore it.', [
            ['Only in the model’s prose', 'It is hard to check there.'],
            ['Nowhere', 'State must be kept somewhere reliable.'],
            ['In the tool descriptions', 'Descriptions are not state storage.'],
          ]),
          mc('Why treat memory entries as untrusted input?', 'A poisoned or wrong entry could steer later runs', 'Validate and limit what memory can influence.', [
            ['Memory is always correct', 'It can be wrong or poisoned.'],
            ['Memory never reaches the model', 'Recalled notes are put in context.'],
            ['Only the user can write to it', 'Other content may also end up stored.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Context and Memory',
    tasks: [
      mc('What is in a model’s context window on one step?', 'Instructions, tool definitions, past messages and tool results', 'Everything the model sees on that call.', [
        ['Only the last word', 'It holds much more than that.'],
        ['Everything it has ever seen', 'It only sees what you include.'],
        ['The user’s whole hard drive', 'Only what you pass in.'],
      ]),
      mc('Which move reduces context size without losing the key facts?', 'Summarise older history and keep the originals elsewhere', 'You can retrieve the originals if needed.', [
        ['Delete the system message', 'The rules would be lost.'],
        ['Paste more documents', 'That grows the context.'],
        ['Turn off tools', 'That removes capability.'],
      ]),
      mc('Which tool result is better for context?', 'Only the fields the model needs', 'Smaller, relevant results save budget.', [
        ['The whole database row', 'It may include irrelevant or sensitive data.'],
        ['A full web page every time', 'It wastes context.'],
        ['Nothing, always', 'The model needs the result.'],
      ]),
      mc('What is long-term memory in an agent system?', 'Facts saved across runs and recalled when relevant', 'The system stores and retrieves them.', [
        ['The model’s weights learning live', 'The weights do not change during a run.'],
        ['The current message list only', 'That is short-term context.'],
        ['The step counter', 'That is state.'],
      ]),
      tf('Larger context is always better.', false, 'This is not correct as stated.', 'Irrelevant context can distract the model and costs more.'),
      tf('A user should be able to see and delete what an agent stores about them.', true, 'This supports privacy and trust.', 'Users should have this control.'),
      wtask({
        prompt: 'In about 60–90 words, describe how you would keep an agent’s context small during a long task while keeping the facts it needs.',
        scenario: 'An agent works on a ticket for two hours and its context is nearly full.',
        starter: 'To keep the context small I would ',
        minWords: 55,
        checklist: ['Mentions summarising or trimming', 'Mentions retrieving just in time', 'Mentions keeping key facts or state'],
        modelAnswer: 'To keep the context small I would summarise older turns into a few lines and trim messages that no longer matter, while keeping the system message and the user’s goal. I would store key facts and task state outside the model and retrieve documents just in time instead of pasting them, and return only the fields each tool result needs. I would also measure the context size so I notice growth early.',
        groups: [
          ['sum', 'Summarise or trim', ['summar', 'trim', 'compact', 'shorten'], 25, 'You mentioned summarising or trimming.', 'Mention summarising or trimming.'],
          ['jit', 'Retrieve later', ['just in time', 'retrieve', 'load when', 'fetch', 'reference'], 25, 'You mentioned retrieving later.', 'Mention retrieving content just in time.'],
          ['state', 'Keep facts', ['state', 'store', 'key facts', 'memory', 'outside'], 30, 'You mentioned keeping key facts.', 'Say where key facts are kept.'],
        ],
      }),
    ],
  },
};
