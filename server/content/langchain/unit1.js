import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Understand how the LangChain 1.x packages fit together, then install them, keep your OpenAI key safe and make your first model call.',
  modules: {
    1: {
      summary: 'What LangChain is and how the pieces fit.',
      sessions: [{
        t: 'The LangChain ecosystem in one picture',
        s: 'Know what each package is for and what changed in 1.0.',
        md: `
## What LangChain is
**LangChain** is an open-source framework for building applications on top of large language models (LLMs). It gives you common building blocks (models, messages, tools, retrievers, agents) so that your code is not tied to one provider.

*This course is independent. It is not an official LangChain product and is not affiliated with or endorsed by LangChain, Inc. or OpenAI. LangChain changes quickly: this material targets the **1.x** line (Python). Check docs.langchain.com for current details and model names.*

## The pieces
| Piece | Role |
| --- | --- |
| \`langchain\` | The high-level package: agents (\`create_agent\`), the model initializer (\`init_chat_model\`), tools, messages and middleware |
| \`langchain-core\` | Base abstractions: messages, prompt templates, runnables, vector store interfaces |
| Provider packages, for example \`langchain-openai\` | Connect LangChain to one provider (\`ChatOpenAI\`, \`OpenAIEmbeddings\`) |
| LangGraph | The runtime that powers agents: state, persistence, streaming, human-in-the-loop |
| LangSmith | Tracing, debugging and evaluation of runs (a separate service) |
| \`langchain-classic\` | Older, legacy chains and utilities that moved out of the main package |

## What changed in 1.0
LangChain 1.0 (the first stable major version) focused the package:
- **\`create_agent\`** (in \`langchain.agents\`) is the standard way to build agents. It replaces the older \`langgraph.prebuilt.create_react_agent\`, and its \`prompt\` argument became \`system_prompt\`.
- **Middleware** lets you control the agent loop (for example summarising long conversations or asking a human to approve an action).
- **Standard content blocks** give one way to read model output across providers.
- Legacy chains and many old helpers moved to **\`langchain-classic\`**.

If you find a tutorial that imports \`LLMChain\` or \`initialize_agent\`, it was written for an older version.

## When to use it
LangChain helps when you want to **switch providers**, **compose steps**, give a model **tools**, or add **retrieval**. For a single, simple API call you may not need a framework at all. Choose the lightest tool that solves the problem.

## Languages
There is a Python library and a JavaScript library with similar ideas. This course uses **Python**.
`,
        q: [
          mc('Which package connects LangChain to OpenAI models?', 'langchain-openai', 'Provider packages hold the integration classes such as ChatOpenAI.', [
            ['langchain-core', 'langchain-core holds provider-neutral abstractions.'],
            ['langchain-classic', 'It holds legacy chains and helpers.'],
            ['langsmith', 'LangSmith is for tracing and evaluation.'],
          ]),
          mc('Which function is the standard way to build an agent in LangChain 1.x?', 'create_agent from langchain.agents', 'It replaced the older prebuilt ReAct helper.', [
            ['initialize_agent from langchain.agents', 'That belongs to older versions.'],
            ['LLMChain', 'LLMChain is a legacy chain, not the agent builder.'],
            ['create_react_agent from langgraph.prebuilt', 'This is the helper that create_agent replaced.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Your first model call.',
      sessions: [{
        t: 'Install, protect your key, call a model',
        s: 'Set up a project and make a first call with init_chat_model.',
        md: `
## Set up
Create a virtual environment and install the packages. Use a supported Python 3.10 or newer (check the docs for the current minimum).

\`\`\`bash
python -m venv .venv
source .venv/bin/activate        # Windows PowerShell: .venv\\Scripts\\Activate.ps1
pip install -U langchain langchain-openai
\`\`\`

## Keep your key out of your code
Your OpenAI API key is a **secret**. Anyone who has it can spend your money.
- Store it in an **environment variable** named \`OPENAI_API_KEY\`. The OpenAI integration reads it automatically.
- If you use a \`.env\` file, add \`.env\` to **.gitignore** before your first commit.
- Never paste a key into code, chat or screenshots. If it leaks, **revoke it** and create a new one.

\`\`\`bash
export OPENAI_API_KEY="..."      # PowerShell: $env:OPENAI_API_KEY = "..."
\`\`\`

## Your first call
\`\`\`python
from langchain.chat_models import init_chat_model

model = init_chat_model("openai:gpt-5.4")   # example name: check current model names

response = model.invoke("Explain what an API is in one sentence.")
print(response.content)
\`\`\`

- \`init_chat_model\` builds a chat model from a **provider:model** string.
- \`invoke\` sends the input and **waits** for the full reply.
- The result is an **AIMessage**: \`response.content\` holds the text, and \`response.usage_metadata\` usually reports token counts.

## Model names change
Model names and availability change often. Treat the string above as an **example**, and read the current list in OpenAI’s documentation. Keep the name in one place, such as a constant or a setting, so it is easy to update.

## The same thing with the provider class
\`\`\`python
from langchain_openai import ChatOpenAI

model = ChatOpenAI(model="gpt-5.4")
\`\`\`
Both routes give a chat model with the same methods. \`init_chat_model\` is convenient when you may change provider.

## Costs
Each call uses tokens, and tokens cost money. While learning, use short prompts, set limits (a later session), and check your usage dashboard.
`,
        q: [
          mc('Where should the OpenAI API key live?', 'In an environment variable such as OPENAI_API_KEY, kept out of version control', 'The integration reads the variable, and the key never enters your code.', [
            ['Directly in the Python source file', 'It can leak when you share or commit the code.'],
            ['In the README so teammates can find it', 'A README is usually public to everyone with repo access.'],
            ['In the model name string', 'The string selects a model; it is not a place for secrets.'],
          ]),
          mc('What does model.invoke("...") return for a chat model?', 'An AIMessage whose content holds the reply', 'The result is a message object, not a bare string.', [
            ['An open network socket', 'The library hides the connection.'],
            ['A list of every earlier conversation', 'A single call does not store history.'],
            ['A Python generator of tokens', 'That is what stream returns, not invoke.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · Getting Started with LangChain 1.x',
    tasks: [
      mc('What is LangGraph’s role in LangChain 1.x agents?', 'It is the runtime beneath create_agent, handling state, persistence and streaming', 'create_agent builds a LangGraph-based agent.', [
        ['It is the OpenAI model itself', 'Models come from providers.'],
        ['It is only a tracing website', 'Tracing is LangSmith.'],
        ['It stores your API keys', 'Keys belong in environment variables.'],
      ]),
      mc('Where did legacy chains such as LLMChain move in 1.0?', 'To the langchain-classic package', 'Old chains and helpers were moved out of the main package.', [
        ['They were merged into langchain-openai', 'Provider packages hold integrations.'],
        ['They moved to LangSmith', 'LangSmith is a separate observability service.'],
        ['They were never changed', 'They did move.'],
      ]),
      mc('What should you do if your API key appears in a public repository?', 'Revoke it and create a new key', 'A leaked key must be assumed compromised.', [
        ['Delete the commit and keep using the key', 'Git history and clones can still reveal it.'],
        ['Rename the file', 'The key is still exposed.'],
        ['Nothing, keys are public by design', 'API keys are secret.'],
      ]),
      mc('Why keep the model name in one constant or setting?', 'Model names change, so you can update it in one place', 'Names and availability change over time.', [
        ['Because Python forbids strings in function calls', 'Strings are allowed.'],
        ['Because LangChain rejects unknown models', 'The reason is maintenance, not rejection.'],
        ['Because it encrypts the name', 'Constants do not encrypt anything.'],
      ]),
      tf('In LangChain 1.x, create_agent replaces the older langgraph.prebuilt.create_react_agent.', true, 'create_agent in langchain.agents is the standard builder, and its prompt argument became system_prompt.', 'The older helper was replaced by create_agent.'),
      tf('LangChain is an official OpenAI product.', false, 'This is not correct as stated.', 'LangChain is an independent open-source framework by LangChain, Inc., not an OpenAI product.'),
      wr({
        points: 20,
        prompt: 'Explain in about 80–120 words how you would set up a new LangChain project safely. Cover the packages you install, where the OpenAI key lives, what you add to .gitignore, and how you make a first test call.',
        scenario: 'A teammate is starting their first LangChain project and asks you for a setup checklist.',
        starter: 'To start a new LangChain project safely, I would first create a virtual environment and install the packages. ',
        minWords: 70,
        checklist: ['Names the packages', 'Key in an environment variable', '.gitignore for .env', 'A first call with init_chat_model and invoke'],
        modelAnswer: 'To start a new LangChain project safely, I would first create a virtual environment and install the packages with pip install -U langchain langchain-openai. I would set the OpenAI key in the OPENAI_API_KEY environment variable and never write it in code. If I use a .env file, I add it to .gitignore before the first commit. For a first test, I would call init_chat_model with a provider and model string, keep the model name in one constant because names change, run model.invoke with a short prompt and print the response content. Finally I would watch my usage dashboard to keep costs low.',
        rubric: { criteria: [
          crit('pkg', 'Packages', 'Names the packages.', 20, [
            K.any('pkg', ['langchain-openai', 'pip install', 'langchain'], 'You named the packages.', 'Name langchain and langchain-openai.'),
          ]),
          crit('key', 'Key safety', 'Keeps the key out of code.', 30, [
            K.any('key', ['environment variable', 'openai_api_key', 'never write'], 'You kept the key in an environment variable.', 'Say the key lives in an environment variable.'),
            K.any('git', ['.gitignore', 'gitignore'], 'You protected .env with .gitignore.', 'Mention adding .env to .gitignore.'),
          ]),
          crit('call', 'First call', 'Describes a first call.', 30, [
            K.any('call', ['init_chat_model', 'invoke', 'chatopenai'], 'You described the first call.', 'Describe init_chat_model and invoke.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
