import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Evolve an API without breaking clients, and make it reliable with retries, idempotency keys, caching and rate limits.',
  modules: {
    7: {
      summary: 'Versioning and backward compatibility.',
      sessions: [{
        t: 'Change without breaking your consumers',
        s: 'Separate breaking from non-breaking changes and plan a deprecation.',
        md: `
## Breaking and non-breaking changes
Clients you cannot see are using your API. A change is **breaking** if a correctly written existing client can stop working.

| Usually non-breaking | Usually breaking |
| --- | --- |
| Add a new endpoint | Remove or rename an endpoint |
| Add an optional request field | Make an optional request field required |
| Add a new response field | Remove or rename a response field |
| Add a new value to a documented open set, if clients were told to expect it | Change a field type (string to number) |
| Make validation more permissive | Make validation stricter |

**Tolerant reader** rule: tell clients to **ignore unknown fields**. That makes adding fields safe. Also decide in advance whether enum values may grow.

## Versioning strategies
| Strategy | Example | Notes |
| --- | --- | --- |
| In the path | \`/v2/books\` | Very visible and easy to route; changes the URL of every resource |
| In a header | \`Api-Version: 2\` | Keeps URLs stable; harder to try in a browser |
| In the media type | \`Accept: application/vnd.example.v2+json\` | Precise, but more complex |
| No versions, only additive changes | Evolve forever | Works if you are disciplined; major redesigns are hard |

There is no single right answer. What matters is a **documented policy** and a **real commitment**.

## Deprecation
1. **Announce** early in the changelog and the docs.
2. Signal it in responses. The **Sunset** header (RFC 8594) states the planned end date, and many APIs also send a **Deprecation** header.
3. **Measure** who still uses the old behaviour, and contact them.
4. Give a **realistic timeline**, then remove it.

## Semantic versioning of an API
Many teams use **major.minor.patch**: a **major** version for breaking changes, minor for additive ones and patch for fixes. Only the major number usually appears in URLs.
`,
        q: [
          mc('Which change is usually breaking for existing clients?', 'Renaming a response field', 'Clients read the old name and would no longer find it.', [
            ['Adding a new optional response field', 'Tolerant clients ignore unknown fields.'],
            ['Adding a new endpoint', 'Existing calls keep working.'],
            ['Adding a new optional request parameter', 'Existing requests remain valid.'],
          ]),
          mc('What does the tolerant reader rule tell clients to do?', 'Ignore fields they do not recognise', 'This makes additive changes safe.', [
            ['Reject any response with new fields', 'That would make every addition breaking.'],
            ['Re-download the API description each call', 'That is not part of the rule.'],
            ['Stop using the API after a change', 'The rule exists to avoid that.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Retries, idempotency keys, caching and rate limits.',
      sessions: [{
        t: 'Reliability features clients can trust',
        s: 'Make unsafe operations retry-safe, use conditional requests and design rate limits.',
        md: `
## Idempotency keys
POST is not idempotent, but payments and orders must not be created twice. An **idempotency key** is a unique value the client sends with the request, such as an \`Idempotency-Key\` header (a widely used convention, with an IETF draft; check its status).

\`\`\`http
POST /payments HTTP/1.1
Idempotency-Key: 6f9c1c2e-8e1d-4a9b-b0f5-2d7e4f3c9a10
Content-Type: application/json

{ "amount": 2500, "currency": "usd" }
\`\`\`

The server stores the **first result** under that key for a limited time. A repeat with the **same key and same body** returns the stored result instead of acting again. The same key with a **different body** should be rejected.

## Caching and conditional requests
- **Cache-Control** tells clients and caches how long a response is fresh.
- An **ETag** is a validator for a specific version of a representation.
- **If-None-Match** with the ETag lets a client ask "has it changed?". If not, the server answers **304 Not Modified** with no body, saving bandwidth.
- **If-Match** with the ETag on PUT or PATCH prevents **lost updates**: if someone else changed the resource, the server answers **412 Precondition Failed**.

\`\`\`http
GET /books/42
ETag: "v7"

PUT /books/42
If-Match: "v7"
\`\`\`

## Rate limiting
Limits protect the service and keep use fair.
- Respond **429 Too Many Requests** when a client exceeds the limit.
- Send **Retry-After** to say when to try again.
- Document the limits, and expose the remaining quota in headers if you can (names vary; an IETF draft proposes standard names).
- Clients should **back off** (wait longer after each failure, with some random jitter) rather than retry instantly.

## Timeouts and long work
For slow operations, return **202 Accepted** with a status resource the client can poll, instead of holding the connection open.
`,
        q: [
          mc('What does a server do with an idempotency key?', 'Stores the first result so a repeat returns it without acting again', 'This makes POST safe to retry.', [
            ['Encrypts the request body', 'The key is not encryption.'],
            ['Counts requests for billing only', 'Its job is to deduplicate.'],
            ['Changes POST into GET', 'The method does not change.'],
          ]),
          mc('Which status code does a server send when an If-Match precondition fails?', '412 Precondition Failed', 'It signals that the resource changed since the client’s version.', [
            ['304 Not Modified', '304 is the answer to a matching If-None-Match on a read.'],
            ['404 Not Found', 'The resource still exists.'],
            ['204 No Content', 'This signals success without a body.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Evolution and Reliability',
    tasks: [
      mc('Which change is non-breaking for a tolerant client?', 'Adding a new optional response field', 'Tolerant clients ignore fields they do not know.', [
        ['Removing a response field', 'Clients that read it will fail.'],
        ['Changing a number to a string', 'Parsers will break.'],
        ['Making an optional parameter required', 'Existing requests will fail.'],
      ]),
      mc('Which is a strength of putting the version in the URL path?', 'It is very visible and easy to route', 'You can see and route /v2 directly.', [
        ['It keeps resource URLs identical across versions', 'It changes the URLs.'],
        ['It needs no documentation', 'You still need a policy and docs.'],
        ['It prevents breaking changes', 'Versions do not prevent breaking changes; they contain them.'],
      ]),
      mc('A client repeats POST /payments with the same Idempotency-Key and same body. What should the server do?', 'Return the stored result of the first request', 'The payment is not created twice.', [
        ['Create a second payment', 'That defeats the purpose.'],
        ['Delete the first payment', 'Deletion is unrelated.'],
        ['Return 405', 'The method is allowed.'],
      ]),
      mc('Which response tells a client when to retry after being rate limited?', '429 with a Retry-After header', '429 means too many requests, and Retry-After gives the wait.', [
        ['200 with an empty body', 'It hides the limit.'],
        ['404 with a stack trace', 'The resource exists and traces leak internals.'],
        ['301 to the home page', 'A redirect does not explain the limit.'],
      ]),
      tf('An ETag with If-None-Match can save bandwidth through a 304 response.', true, 'If the representation is unchanged, the server sends 304 with no body.', 'A matching If-None-Match gets a 304 Not Modified, which has no body.'),
      tf('Clients should retry immediately and repeatedly after a 429.', false, 'This is not correct as stated.', 'Clients should wait (respecting Retry-After) and back off with jitter; instant retries make overload worse.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, plan the deprecation of the field "author_name" (replaced by an "author" object) in a public API. Say how you will announce it, how you will signal it in responses, how you will find who still uses it, and the timeline.',
        scenario: 'Hundreds of external developers use the books endpoint.',
        starter: 'To deprecate author_name without breaking clients, I will first keep it and add the new author object. ',
        minWords: 70,
        checklist: ['Keeps the old field while adding the new one', 'Announces in docs and changelog', 'Signals in responses (for example Deprecation or Sunset headers)', 'Measures usage and sets a timeline'],
        modelAnswer: 'To deprecate author_name without breaking clients, I will first keep it and add the new author object so both exist in every response. I will announce the change in the documentation and changelog and email registered developers, with a migration example. Responses that use the old field will carry Deprecation and Sunset headers that state the planned removal date. I will measure how many clients still read author_name through request logs, contact the largest ones, and give a realistic timeline of at least six months. When usage is low and the date has passed, I will remove the field in the next major version.',
        rubric: { criteria: [
          crit('keep', 'Additive first', 'Keeps old field and adds the new one.', 20, [
            K.any('keep', ['keep', 'both', 'add the new', 'alongside'], 'You kept the old field while adding the new one.', 'Say you keep the old field and add the new one.'),
          ]),
          crit('announce', 'Announcement', 'Announces in docs or changelog.', 25, [
            K.any('announce', ['announce', 'changelog', 'documentation', 'docs', 'email'], 'You announced the change.', 'Announce in docs, changelog or email.'),
          ]),
          crit('signal', 'Signals and timeline', 'Uses headers and a timeline.', 35, [
            K.any('signal', ['sunset', 'deprecation', 'header'], 'You signalled in responses.', 'Mention Sunset or Deprecation headers.'),
            K.any('time', ['timeline', 'months', 'date', 'weeks', 'measure', 'logs'], 'You gave a timeline or measurement plan.', 'Add a timeline and say how you measure usage.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
