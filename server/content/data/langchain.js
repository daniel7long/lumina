// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") for this course.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'Getting Started with LangChain 1.x', modules: [
    mod(1, 'What LangChain Is and How the Pieces Fit', ['Describe the roles of langchain, langchain-core, provider packages, LangGraph and LangSmith.', 'Explain what changed in LangChain 1.0.']),
    mod(2, 'Your First Model Call', ['Install the packages and keep the OpenAI key in an environment variable.', 'Call a chat model with init_chat_model and read the response.']),
  ] },
  { n: 2, title: 'Models, Prompts and Structured Output', modules: [
    mod(3, 'Messages, Parameters and Streaming', ['Use message types and model parameters such as timeout and retries.', 'Stream tokens and batch calls.']),
    mod(4, 'Prompt Templates and Structured Output', ['Write reusable prompt templates and compose them with a model.', 'Return validated data with a Pydantic schema.']),
  ] },
  { n: 3, title: 'Tools and Agents', modules: [
    mod(5, 'Writing Tools', ['Define a tool with the tool decorator and a clear docstring.', 'Explain how a model decides to call a tool.']),
    mod(6, 'Building Agents with create_agent', ['Create and invoke an agent with a model, tools and a system prompt.', 'Read the message history to debug an agent run.']),
  ] },
  { n: 4, title: 'Retrieval-Augmented Generation', modules: [
    mod(7, 'Documents, Splitting and Embeddings', ['Load and split documents into chunks.', 'Create embeddings and store them in a vector store.']),
    mod(8, 'Retrievers and RAG Patterns', ['Build a simple RAG flow.', 'Compare a fixed RAG chain with retrieval as an agent tool.']),
  ] },
  { n: 5, title: 'Using LangChain in Real Applications', modules: [
    mod(9, 'Memory, Middleware and Streaming', ['Persist conversation state with a checkpointer and a thread id.', 'Use middleware to control an agent run.']),
    mod(10, 'Testing, Observability and Safety', ['Test LLM code without calling the API.', 'Trace runs and handle keys, cost and prompt injection safely.']),
  ] },
];
