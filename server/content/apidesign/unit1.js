import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Learn what an API contract is, how HTTP requests and responses work, and how methods, safety and idempotency guide design.',
  modules: {
    1: {
      summary: 'What an API is and how HTTP works.',
      sessions: [{
        t: 'APIs as contracts over HTTP',
        s: 'See an API as a promise to its consumers, and read an HTTP exchange.',
        md: `
## An API is a contract
An **API** (application programming interface) is the part of a system that other programs are allowed to use. A web API over HTTP is a **contract**: if a client sends a certain request, the server promises a certain kind of response. Once other people depend on that promise, changing it can break their software. This is why API design deserves more care than internal code.

## Who are the consumers?
- **Front-end developers** building a web or mobile app.
- **Partner teams** or customers integrating with your product.
- **Your own services** calling each other.
- **Scripts and automation** that nobody tells you about.

Good design asks first: *who will call this, what are they trying to do, and what will surprise them?*

## Anatomy of an HTTP exchange
\`\`\`http
GET /books/42 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer <token>

HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 42, "title": "Dune" }
\`\`\`

| Part | Request | Response |
| --- | --- | --- |
| Start line | Method and target (GET /books/42) | Status code and reason (200 OK) |
| Headers | Metadata such as Accept, Authorization | Metadata such as Content-Type, Cache-Control |
| Body | Optional data (JSON for POST) | Optional data (the representation) |

## Status code families
| Family | Meaning |
| --- | --- |
| 2xx | The request succeeded |
| 3xx | The client must take further action, such as follow a redirect |
| 4xx | The client made a mistake |
| 5xx | The server failed |

## Design for the consumer
Prefer **consistent, predictable** behaviour over clever shortcuts. If one endpoint uses \`created_at\` and another uses \`createdAt\`, every consumer pays for the inconsistency forever.

*Note: this course is authored draft text based on public standards such as RFC 9110 (HTTP Semantics). Check the standards for current details.*
`,
        q: [
          mc('Why does an API deserve more careful design than internal code?', 'Other programs depend on its behaviour, so changes can break them', 'An API is a contract: consumers build on what it promises.', [
            ['Because it must always be written in a specific language', 'APIs are described by their HTTP behaviour, not by one implementation language.'],
            ['Because APIs cannot be tested', 'APIs can be tested; the issue is the cost of changing them.'],
            ['Because HTTP forbids changes to a running server', 'HTTP does not forbid changes; changes simply have consequences for clients.'],
          ]),
          mc('Which status code family means the client made a mistake?', '4xx', '4xx codes signal client errors such as bad input or missing permission.', [
            ['2xx', '2xx codes mean success.'],
            ['3xx', '3xx codes mean the client must take further action, such as a redirect.'],
            ['5xx', '5xx codes mean the server failed.'],
          ]),
        ],
      }],
    },
    2: {
      summary: 'Methods, safety and idempotency.',
      sessions: [{
        t: 'Choosing methods: safe and idempotent',
        s: 'Pick the right method and understand why retries depend on it.',
        md: `
## Methods describe intent
HTTP methods tell the server what the client intends. Using them correctly lets caches, proxies and client libraries behave sensibly.

| Method | Typical use | Safe | Idempotent |
| --- | --- | --- | --- |
| GET | Read a resource | Yes | Yes |
| HEAD | Read headers only | Yes | Yes |
| OPTIONS | Ask what is allowed | Yes | Yes |
| PUT | Replace a resource completely | No | Yes |
| DELETE | Remove a resource | No | Yes |
| POST | Create a resource or run an action | No | No |
| PATCH | Change part of a resource | No | Not guaranteed |

## Safe
A **safe** method is read-only in meaning: the client does not request any change. A crawler or prefetcher can call GET without causing harm, so **never use GET to change data** (for example \`GET /orders/7/cancel\`).

## Idempotent
A method is **idempotent** if making the same request several times has the same intended effect on the server as making it once. \`PUT /books/42\` with the same body leaves the book in the same state however often it is sent. \`DELETE /books/42\` twice leaves the book deleted both times (the second response may be 404, but the state is unchanged).

## Why it matters: retries
Networks fail. If a client times out, it cannot tell whether the server processed the request. For **idempotent** methods it can safely **retry**. For **POST** it cannot, unless you add a protection such as an idempotency key (covered later).

## PUT versus PATCH
- **PUT** sends the whole new representation. Fields left out may be reset.
- **PATCH** sends only the changes. Whether it is idempotent depends on the patch format (setting a field is; "add 1 to a counter" is not).

## Method checklist
1. Read data? Use GET.
2. Create where the server chooses the id? Use POST to the collection.
3. Replace at a known address? Use PUT.
4. Partial change? Use PATCH.
5. Remove? Use DELETE.

*Authored draft text; see RFC 9110 for the exact definitions.*
`,
        q: [
          mc('A client times out after sending PUT /books/42 with a full body. What can it do?', 'Retry the same request, because PUT is idempotent', 'Sending the same PUT again leaves the resource in the same state.', [
            ['Never retry, because every method is unsafe to repeat', 'Idempotent methods are designed to be retried safely.'],
            ['Switch to GET to confirm and give up', 'GET can check the state, but retrying PUT is also valid.'],
            ['Retry with POST to be safe', 'POST is not idempotent and could create duplicates.'],
          ]),
          tf('GET /orders/7/cancel is a good design for cancelling an order.', false, 'This is not correct as stated: a state change must not use GET.', 'GET is safe: it must not change state, and prefetchers or crawlers may call it. Use a method such as POST or PATCH, or DELETE where it fits.'),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 1 assessment · HTTP and Resource Foundations',
    tasks: [
      mc('Which method is both safe and idempotent?', 'GET', 'GET reads data without changing it, and repeating it has the same effect.', [
        ['POST', 'POST is neither safe nor idempotent.'],
        ['PUT', 'PUT is idempotent but changes state, so it is not safe.'],
        ['DELETE', 'DELETE is idempotent but changes state, so it is not safe.'],
      ]),
      mc('You want a client to create a new book and let the server choose its id. Which request fits best?', 'POST /books', 'POST to the collection creates a new member whose address the server assigns.', [
        ['PUT /books', 'PUT replaces a resource at a known address; /books is the collection itself.'],
        ['GET /books/new', 'GET must not create data.'],
        ['DELETE /books', 'DELETE removes resources.'],
      ]),
      mc('Which status code family signals that the server failed?', '5xx', '5xx codes mean the server could not fulfil a valid request.', [
        ['2xx', '2xx codes mean success.'],
        ['4xx', '4xx codes mean the client made a mistake.'],
        ['1xx', '1xx codes are informational interim responses.'],
      ]),
      mc('Why can a prefetching browser or crawler be harmful if GET deletes data?', 'GET is expected to be safe, so tools call it without asking', 'Tools rely on GET having no side effects.', [
        ['GET requests are always cached forever', 'GET responses can be cached, but that is not the risk described.'],
        ['GET bodies are encrypted differently', 'Encryption is the same for all methods over HTTPS.'],
        ['Crawlers only use POST', 'Crawlers mostly use GET.'],
      ]),
      tf('DELETE is idempotent, even if the second call returns 404.', true, 'The server state after one or many DELETEs is the same: the resource is gone.', 'The state after repeated DELETEs is identical, so DELETE is idempotent even though the response code may differ.'),
      tf('PATCH is always idempotent.', false, 'This is not correct as stated.', 'PATCH is not guaranteed to be idempotent: a patch like "add 1 to the counter" changes the result each time.'),
      wr({
        points: 20,
        prompt: 'Explain in about 80–120 words why method choice matters for retries. Name at least two methods, say which are idempotent and which are not, and describe what a client should do after a timeout.',
        scenario: 'A mobile app sometimes loses connection after sending a request. You are writing guidance for the app team.',
        starter: 'When a request times out, the client does not know whether the server received it. ',
        minWords: 70,
        checklist: ['Names at least two methods', 'Says which are idempotent', 'Explains what to do after a timeout', 'Mentions a duplicate-creation risk for POST'],
        modelAnswer: 'When a request times out, the client does not know whether the server received it. Idempotent methods such as GET, PUT and DELETE can be retried safely, because repeating them leaves the server in the same state as sending them once. POST is not idempotent, so a blind retry could create a duplicate order or payment. After a timeout, the app should retry idempotent requests with a short delay and a limit, and for POST it should either check the current state first or send an idempotency key so the server can recognise the repeat. Choosing the correct method therefore makes the client simpler and the system safer.',
        rubric: { criteria: [
          crit('methods', 'Methods named', 'Names at least two HTTP methods.', 25, [
            K.any('methods', ['get', 'put', 'delete', 'post', 'patch'], 'You named methods.', 'Name methods such as GET, PUT or POST.', 2),
          ]),
          crit('idem', 'Idempotency', 'Explains idempotent and non-idempotent behaviour.', 30, [
            K.any('idem', ['idempotent', 'same state', 'same effect', 'repeat'], 'You explained idempotency.', 'Explain idempotent as the same effect when repeated.'),
          ]),
          crit('retry', 'Retry guidance', 'Says what to do after a timeout.', 25, [
            K.any('retry', ['retry', 'retries', 'check the state', 'idempotency key', 'duplicate'], 'You gave retry guidance.', 'Say whether and how to retry, and mention duplicates for POST.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
