import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Build retrieval-augmented generation: split documents, embed and store them, then retrieve context for a model.',
  modules: {
    7: {
      summary: 'Documents, splitting and embeddings.',
      sessions: [{
        t: 'From files to searchable vectors',
        s: 'Split documents, create embeddings and store them in a vector store.',
        md: `
## Why retrieval?
A model only knows its training data and what you put in the prompt. **Retrieval-augmented generation (RAG)** finds relevant text from **your** documents and adds it to the prompt, so answers can use current, private information and point to sources.

## The pipeline
1. **Load** documents.
2. **Split** them into chunks.
3. **Embed** each chunk as a vector of numbers.
4. **Store** the vectors.
5. At question time, **retrieve** the most similar chunks and **generate** an answer from them.

## Documents
A LangChain **Document** has \`page_content\` (text) and \`metadata\` (such as the source and page).
\`\`\`python
from langchain_core.documents import Document

docs = [
    Document(page_content="Loans last 21 days. Renewals add 14 days.", metadata={"source": "policy.md"}),
]
\`\`\`
Loaders for files, web pages and other sources live in integration packages such as \`langchain-community\` (install what you need).

## Splitting
Long documents must be cut into **chunks** so that retrieval returns focused text.
\`\`\`python
from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)
chunks = splitter.split_documents(docs)
\`\`\`
- Too **small**: chunks lose context.
- Too **large**: chunks contain mixed topics and cost more tokens.
- **Overlap** keeps sentences that fall on a boundary from losing their context.
- Keep **metadata** so you can cite sources.

## Embeddings and the vector store
An **embedding model** turns text into a vector so that texts with similar meaning are close together.
\`\`\`python
from langchain_openai import OpenAIEmbeddings
from langchain_core.vectorstores import InMemoryVectorStore

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")   # check current model names
store = InMemoryVectorStore(embeddings)
store.add_documents(chunks)

hits = store.similarity_search("How long can I borrow a book?", k=3)
for h in hits:
    print(h.metadata["source"], h.page_content)
\`\`\`
\`InMemoryVectorStore\` is fine for learning; production apps use a persistent vector database. **Use the same embedding model** for indexing and searching.

## Cost note
Embedding documents sends their text to the provider and costs tokens. Do not embed confidential text you are not allowed to send.
`,
        q: [
          mc('Why split documents into chunks before embedding?', 'So retrieval returns focused pieces of text', 'Smaller, topic-focused chunks match questions better.', [
            ['Because embeddings cannot be created for text', 'Embeddings are created from text.'],
            ['Because chunks make the API key shorter', 'Keys are unrelated.'],
            ['Because Python lists need small items', 'It is a retrieval-quality decision.'],
          ]),
          mc('Why must you use the same embedding model for indexing and searching?', 'Vectors from different models are not comparable', 'Similarity only makes sense within one embedding space.', [
            ['Because the file extension must match', 'Extensions are irrelevant.'],
            ['Because the vector store refuses unknown names', 'The reason is mathematical comparability.'],
            ['Because it lowers the temperature', 'Embeddings have no temperature.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Retrievers and RAG patterns.',
      sessions: [{
        t: 'Answer from your own data',
        s: 'Build a simple RAG flow and compare it with retrieval as an agent tool.',
        md: `
## A retriever
A **retriever** takes a question and returns documents.
\`\`\`python
retriever = store.as_retriever(search_kwargs={"k": 3})
docs = retriever.invoke("How long can I borrow a book?")
\`\`\`

## Pattern 1: a fixed two-step flow
Always retrieve, then answer. It is simple, fast and predictable.
\`\`\`python
def answer(question: str) -> str:
    docs = retriever.invoke(question)
    context = "\\n\\n".join(f"[{d.metadata['source']}] {d.page_content}" for d in docs)
    messages = [
        ("system", "Answer using only the context. If it is not there, say you do not know. Cite sources in brackets."),
        ("human", f"Context:\\n{context}\\n\\nQuestion: {question}"),
    ]
    return model.invoke(messages).content
\`\`\`

## Pattern 2: retrieval as a tool
Give the agent a tool that searches the store, and let it **decide** whether and what to search.
\`\`\`python
from langchain.tools import tool
from langchain.agents import create_agent

@tool
def search_policies(query: str) -> str:
    """Search the library policy documents and return the most relevant passages."""
    docs = retriever.invoke(query)
    return "\\n\\n".join(f"[{d.metadata['source']}] {d.page_content}" for d in docs)

agent = create_agent(model="openai:gpt-5.4", tools=[search_policies],
                     system_prompt="Use search_policies for policy questions and cite sources.")
\`\`\`

| Pattern | Strength | Weakness |
| --- | --- | --- |
| Fixed flow | Predictable, one model call, easy to test | Retrieves even when unnecessary |
| Retrieval as a tool | Can skip search, rewrite queries, search more than once | More calls, less predictable |

## Making RAG reliable
- Tell the model to **use only the context** and to say when it does not know.
- Return **sources** so people can check.
- **Evaluate retrieval separately**: for test questions, did the right chunk appear in the top results?
- Tune **chunk size, k and overlap** using your test questions.
- Treat retrieved text as **untrusted input**. A document can contain instructions meant to hijack the model (prompt injection), so never give a RAG agent powerful tools without safeguards.
- Remove or restrict **private data** according to who is asking.
`,
        q: [
          mc('What is one advantage of the fixed two-step RAG flow?', 'It is predictable and easy to test', 'Every question follows the same steps.', [
            ['It lets the model decide to search several times', 'That is the advantage of the agent pattern.'],
            ['It needs no model at all', 'It still calls a model to write the answer.'],
            ['It removes prompt injection risk', 'Retrieved text is still untrusted input.'],
          ]),
          mc('Why instruct the model to answer only from the context and say when it does not know?', 'It reduces made-up answers when the documents lack the information', 'It keeps answers grounded in the sources.', [
            ['It makes retrieval faster', 'It affects the answer, not retrieval speed.'],
            ['It deletes the vector store', 'It does not touch storage.'],
            ['It guarantees every answer is correct', 'It lowers the risk but does not guarantee correctness.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Retrieval-Augmented Generation',
    tasks: [
      mc('Which is the correct order of a basic RAG pipeline?', 'Load, split, embed and store, retrieve, generate', 'Documents are prepared first and used at question time.', [
        ['Generate, embed, load, split', 'Generation needs retrieved context first.'],
        ['Retrieve, load, split, embed', 'You cannot retrieve before the data is indexed.'],
        ['Embed, generate, split, load', 'The order does not make sense.'],
      ]),
      mc('What is the purpose of chunk_overlap?', 'To keep context across chunk boundaries', 'Overlap repeats a little text between neighbouring chunks.', [
        ['To compress the vectors', 'It does not compress anything.'],
        ['To hide metadata', 'Metadata is separate.'],
        ['To pick a cheaper model', 'It does not select models.'],
      ]),
      mc('What does k=3 mean in similarity_search(query, k=3)?', 'Return the three most similar chunks', 'k sets how many results come back.', [
        ['Use three embedding models', 'One embedding model is used.'],
        ['Wait three seconds', 'k is not a delay.'],
        ['Split the query into three words', 'k is not about splitting the query.'],
      ]),
      mc('Which is a safety risk specific to RAG?', 'Retrieved documents may contain instructions that hijack the model (prompt injection)', 'Retrieved text is untrusted input.', [
        ['Documents are always encrypted so cannot be read', 'Retrieved text is readable by the model.'],
        ['Vectors cannot be stored', 'They can.'],
        ['Chunks must be exactly 1000 characters', 'There is no such rule.'],
      ]),
      tf('A good RAG system should return sources so users can check the answer.', true, 'Sources make answers verifiable.', 'Citing sources helps users verify and debug.'),
      tf('InMemoryVectorStore is the best choice for a large production system.', false, 'This is not correct as stated.', 'It is convenient for learning and tests; production systems usually use a persistent vector database.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, explain how you would evaluate and improve a RAG assistant that sometimes gives wrong answers about library rules. Cover test questions, checking retrieval, and what you would tune.',
        scenario: 'Users report that the assistant sometimes quotes the wrong loan length.',
        starter: 'I would start by building a small set of test questions with known correct answers. ',
        minWords: 70,
        checklist: ['A set of test questions', 'Checks whether retrieval found the right chunk', 'Names things to tune (chunk size, k, overlap, prompt)', 'Mentions sources or grounding'],
        modelAnswer: 'I would start by building a small set of test questions with known correct answers and the document passage that contains each answer. For each question I would check retrieval first: does the right chunk appear in the top results? If not, I would tune chunk size, overlap and k, or improve the metadata. If the right chunk is retrieved but the answer is still wrong, I would tighten the prompt so the model uses only the context, says when it does not know and cites its sources. After each change I would rerun all test questions, compare the scores, and keep adding real user questions to the set.',
        rubric: { criteria: [
          crit('tests', 'Test questions', 'Uses a set of test questions.', 25, [
            K.any('tests', ['test questions', 'test set', 'known correct', 'evaluate'], 'You used test questions.', 'Mention a set of test questions with known answers.'),
          ]),
          crit('retr', 'Retrieval check', 'Checks retrieval separately.', 30, [
            K.any('retr', ['retrieval', 'right chunk', 'top results', 'retrieved'], 'You checked retrieval.', 'Check whether the right chunk was retrieved.'),
          ]),
          crit('tune', 'Tuning', 'Names what to tune.', 25, [
            K.any('tune', ['chunk size', 'overlap', 'k ', 'prompt', 'metadata', 'embedding'], 'You named tuning options.', 'Name chunk size, overlap, k or the prompt.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
