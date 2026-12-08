import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Write the contract in OpenAPI, then return errors with correct status codes and RFC 9457 problem details.',
  modules: {
    5: {
      summary: 'Describing an API with OpenAPI.',
      sessions: [{
        t: 'A contract you can read, test and generate from',
        s: 'Read and write a small OpenAPI description.',
        md: `
## Why describe the API?
An **OpenAPI description** is a machine-readable document (YAML or JSON) that states what an API offers. Tools can use it to produce documentation, mock servers, client libraries and tests, and to check that the server really follows the contract. Writing it **before** the code is called *design-first*; generating it from code is *code-first*. Both work; the important part is that the description is **kept true**.

## The shape of a document
\`\`\`yaml
openapi: 3.1.0
info:
  title: Library API
  version: 1.0.0
paths:
  /books/{bookId}:
    get:
      summary: Get one book
      parameters:
        - name: bookId
          in: path
          required: true
          schema: { type: string }
      responses:
        '200':
          description: The book
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Book'
        '404':
          description: No such book
components:
  schemas:
    Book:
      type: object
      required: [id, title]
      properties:
        id: { type: string }
        title: { type: string }
        published_year: { type: integer }
\`\`\`

| Key | Purpose |
| --- | --- |
| openapi | The version of the specification the document uses |
| info | Title, API version and description |
| paths | Each URL and the operations (get, post, ...) on it |
| components | Reusable schemas, parameters and responses |

## Versions
The OpenAPI specification has had several releases. Version 3.1 aligned schemas with JSON Schema, and version 3.2 (published in 2025) added features such as streaming media types and hierarchical tags while staying compatible with 3.1 documents. Check which version your tools support.

## Good habits
- Use **$ref** to reuse schemas, so a Book is defined once.
- Describe **every response** the operation can return, including errors.
- Add **examples** to schemas and responses; they become documentation and test data.
- Mark **required** fields explicitly.
- Run a **linter** and validate the document in your build.
- Check that the live server matches the description (contract testing).

*The description language is maintained by the OpenAPI Initiative; this course is an independent, authored draft.*
`,
        q: [
          mc('What does $ref do in an OpenAPI document?', 'It points to a reusable definition so it is written once', '$ref avoids duplicated schemas.', [
            ['It sends a request to the server', 'OpenAPI describes requests; it does not send them.'],
            ['It encrypts the document', 'It has nothing to do with encryption.'],
            ['It marks a field as optional', 'Required fields are listed with required.'],
          ]),
          mc('What is the main benefit of a machine-readable description?', 'Tools can generate docs, mocks, clients and tests from it', 'One contract can feed many tools.', [
            ['It makes the server faster', 'It does not change server performance.'],
            ['It removes the need to design', 'Design is still needed; the document records it.'],
            ['It replaces authentication', 'Security is described, not replaced.'],
          ]),
        ],
      }],
    },
    6: {
      summary: 'Errors, status codes and problem details.',
      sessions: [{
        t: 'Errors that clients can act on',
        s: 'Choose correct status codes and return RFC 9457 problem details.',
        md: `
## Errors are part of the design
Clients spend much of their code handling failures. A good error tells them **what went wrong**, **whether to retry**, and **what to fix**.

## Choosing status codes
| Situation | Code |
| --- | --- |
| Malformed request, missing or invalid input | 400 Bad Request |
| Not authenticated (no or bad credentials) | 401 Unauthorized |
| Authenticated but not allowed | 403 Forbidden |
| Resource does not exist | 404 Not Found |
| Method not supported on this URL | 405 Method Not Allowed (with an Allow header) |
| Conflicts with current state, such as a duplicate | 409 Conflict |
| Well-formed but fails validation rules | 422 Unprocessable Content |
| Too many requests | 429 Too Many Requests |
| Unexpected server failure | 500 Internal Server Error |
| Temporarily unavailable | 503 Service Unavailable |

Some teams use 400 for all validation errors and others use 422. Either is fine **if it is consistent and documented**.

## Problem details (RFC 9457)
RFC 9457 defines a standard JSON error shape with the media type \`application/problem+json\`. It replaces the earlier RFC 7807.

\`\`\`http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/invalid-loan",
  "title": "Loan request is invalid",
  "status": 422,
  "detail": "The member already has 5 active loans.",
  "instance": "/loans/requests/9f2c",
  "errors": [ { "field": "book_id", "message": "Limit reached" } ]
}
\`\`\`

| Member | Meaning |
| --- | --- |
| type | A URI that identifies the kind of problem (defaults to about:blank) |
| title | A short, human-readable summary of the problem type |
| status | The HTTP status code (a convenience copy) |
| detail | An explanation of this occurrence |
| instance | A URI identifying this occurrence |

You may add **extension members** such as errors. Clients should ignore members they do not know.

## Error design rules
1. **Never leak internals**: no stack traces or SQL in the body.
2. Make messages **specific and actionable**, and keep a stable machine-readable \`type\` for code to check.
3. Use the **same format** for every endpoint.
4. Do not return 200 with an error inside the body.
5. Log the details on the server, with a correlation id the client can quote.
`,
        q: [
          mc('A caller is logged in but is not allowed to delete another user’s book. Which status fits best?', '403 Forbidden', 'The identity is known, but the action is not permitted.', [
            ['401 Unauthorized', '401 means the caller is not authenticated (no or bad credentials).'],
            ['404 Not Found', '404 can hide a resource in special cases, but 403 states the real situation.'],
            ['200 OK', 'The request did not succeed.'],
          ]),
          mc('Which media type does RFC 9457 define for JSON problem details?', 'application/problem+json', 'This tells clients the body follows the problem details format.', [
            ['application/error', 'This is not the registered type.'],
            ['text/problem', 'This is not the registered type.'],
            ['application/json-problem-xml', 'This is not a real type.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 3 assessment · Contracts and Errors',
    tasks: [
      mc('Which section of an OpenAPI document holds reusable schemas?', 'components', 'Reusable schemas, parameters and responses live under components.', [
        ['info', 'info holds the title, version and description.'],
        ['paths', 'paths lists the URLs and operations.'],
        ['servers', 'servers lists the base URLs.'],
      ]),
      mc('What is design-first?', 'Writing and agreeing the API description before implementing it', 'The contract guides the build.', [
        ['Generating the description from finished code', 'That is code-first.'],
        ['Skipping documentation', 'Design-first creates documentation early.'],
        ['Designing only the user interface', 'It concerns the API contract.'],
      ]),
      mc('Which status code fits "a request was well-formed but violates a business rule"?', '422 Unprocessable Content', 'The syntax is valid, but the content cannot be processed.', [
        ['500 Internal Server Error', 'The server did not fail.'],
        ['401 Unauthorized', 'The issue is not authentication.'],
        ['301 Moved Permanently', 'Nothing was moved.'],
      ]),
      mc('Which is a mistake in error design?', 'Returning 200 OK with an error message in the body', 'Clients, caches and monitoring read the status code.', [
        ['Using the same format for every endpoint', 'Consistency is recommended.'],
        ['Adding a correlation id to the response', 'Correlation ids help support.'],
        ['Using a stable type value', 'Stable type values help clients.'],
      ]),
      tf('RFC 9457 obsoletes RFC 7807.', true, 'RFC 9457 replaces the earlier problem details specification.', 'RFC 9457 is the current specification and replaces RFC 7807.'),
      tf('A good error body should include the stack trace so developers can debug.', false, 'This is not correct as stated.', 'Stack traces and internals can leak information; log them on the server and give the client a correlation id.'),
      wr({
        points: 20,
        prompt: 'Write the error response (about 70–110 words including the explanation) for this case: a client sends POST /loans for a member who already has the maximum number of loans. State the status code and show the problem details fields you would return, then explain why the client can act on it.',
        scenario: 'Your API uses application/problem+json for all errors.',
        starter: 'The API responds with status 422 and the problem details body: ',
        minWords: 60,
        checklist: ['Names a status code', 'Uses type, title, status and detail', 'Uses application/problem+json', 'Explains how the client can act'],
        modelAnswer: 'The API responds with status 422 and the problem details body: Content-Type application/problem+json, type https://api.example.com/problems/loan-limit-reached, title "Loan limit reached", status 422, detail "The member already has 5 active loans.", and an instance URI for this request. The request is well formed, so this is not a 400, and the caller is allowed to borrow, so it is not a 403. The client can read the stable type value to show a clear message, suggest returning a book, and avoid retrying the same request. Because every endpoint uses the same format, one error handler is enough.',
        rubric: { criteria: [
          crit('status', 'Status code', 'Chooses a suitable status code.', 20, [
            K.any('status', ['422', '409', '400'], 'You chose a suitable status code.', 'Name a status such as 422, 409 or 400.'),
          ]),
          crit('fields', 'Problem fields', 'Uses problem details members.', 35, [
            K.any('fields', ['type', 'title', 'detail', 'instance', 'status'], 'You used problem details members.', 'Use members such as type, title, status, detail.', 3),
            K.any('media', ['application/problem+json', 'problem+json'], 'You named the media type.', 'Name application/problem+json.'),
          ]),
          crit('act', 'Actionable', 'Explains what the client can do.', 25, [
            K.any('act', ['client can', 'retry', 'message', 'show', 'return a book'], 'You explained how the client can act.', 'Explain what the client can do with the error.'),
          ]),
          crit('length', 'Length', 'Writes at least 60 words.', 20, [
            K.words('len', 60, 'Your answer has enough detail.', 'Add more detail to reach about 70 words.'),
          ]),
        ] },
      }),
    ],
  },
};
