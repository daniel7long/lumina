import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Secure the API, document it for real users, and review a design with a checklist.',
  modules: {
    9: {
      summary: 'Authentication, authorization and API security.',
      sessions: [{
        t: 'Who are you, and what may you do?',
        s: 'Separate authentication from authorization and avoid common API weaknesses.',
        md: `
## Two different questions
- **Authentication**: *who is calling?* (proving identity)
- **Authorization**: *what is this caller allowed to do?* (permissions)

Confusing them causes serious bugs. A valid login does not mean permission to read every record.

## Common mechanisms
| Mechanism | Idea | Notes |
| --- | --- | --- |
| API key | A secret string identifying an application | Easy, but usually identifies the app, not a user; rotate and never put it in URLs |
| Bearer token | A token sent as \`Authorization: Bearer <token>\` | Whoever holds it can use it, so keep it secret and use HTTPS |
| OAuth 2.0 | A framework for obtaining limited-scope tokens on a user’s behalf | Defined in RFC 6749; bearer token use is in RFC 6750 |
| Mutual TLS | Both sides present certificates | Strong for service-to-service |

Always use **HTTPS**. Never send credentials over plain HTTP.

## Scopes and least privilege
Give each token only the **scopes** it needs, such as \`books:read\`. Short lifetimes and revocation reduce damage when a token leaks.

## Typical API weaknesses
The OWASP API Security Top 10 is a respected list of common problems. A few to know:
1. **Broken object-level authorization**: the API takes an id from the URL and returns the object without checking that the caller owns it. Changing \`/orders/1001\` to \`/orders/1002\` shows someone else’s order.
2. **Broken authentication**: weak tokens, no lockout, tokens in URLs.
3. **Excessive data exposure and mass assignment**: returning whole database rows, or letting a client set fields such as \`is_admin\` by sending them.
4. **Unrestricted resource consumption**: no limits on page size, uploads or request rate.

## Defensive habits
- Check authorization on **every** request, on the server.
- **Validate** input types, sizes and formats.
- Return **only** the fields the caller should see.
- Rate limit and log; **never log secrets**.
- Use **401** for missing or invalid credentials (with a WWW-Authenticate header) and **403** when the caller is known but not allowed.
`,
        q: [
          mc('What question does authorization answer?', 'What is this caller allowed to do?', 'Authorization checks permissions.', [
            ['Who is this caller?', 'That is authentication.'],
            ['How fast is the network?', 'It has nothing to do with permissions.'],
            ['Which JSON library is used?', 'It is unrelated to access control.'],
          ]),
          mc('A caller changes /orders/1001 to /orders/1002 and sees another customer’s order. What is this weakness called?', 'Broken object-level authorization', 'The server did not check that the caller owns the object.', [
            ['Rate limiting', 'Rate limiting controls request volume.'],
            ['Idempotency', 'Idempotency concerns repeated requests.'],
            ['Content negotiation', 'It concerns response formats.'],
          ]),
        ],
      }],
    },
    10: {
      summary: 'Documentation and design review.',
      sessions: [{
        t: 'Docs people use, and a review checklist',
        s: 'Write documentation for real tasks and review a design before building.',
        md: `
## Documentation is part of the product
An API with no useful documentation is unusable, however well designed. Good documentation has several layers:

| Layer | Purpose |
| --- | --- |
| Getting started | Make a first successful call in minutes |
| Guides | Explain tasks and concepts (authentication, pagination, errors) |
| Reference | Every endpoint, parameter, response and error, often generated from OpenAPI |
| Examples | Copyable requests and responses |
| Changelog | What changed, when, and how to migrate |

## Writing tips
- Start with the **task** the reader wants to finish.
- Show a **complete request and response** for each operation.
- Document **errors** and what to do about each.
- State **limits** (rate, size, page maximums) and **defaults**.
- Keep examples **runnable** and tested.
- Keep the reference **generated** from the contract so it stays true.

## A design review checklist
1. **Resources and URLs**: nouns, plural collections, shallow nesting, consistent names.
2. **Methods and status codes**: correct semantics, safe and idempotent methods used properly.
3. **Representations**: consistent naming, ISO 8601 times, string ids.
4. **Lists**: limits, filters, sort, stable pagination.
5. **Errors**: one format, correct codes, no internals.
6. **Evolution**: breaking-change policy, versioning, deprecation plan.
7. **Reliability**: idempotency for unsafe operations, ETags where needed, documented rate limits.
8. **Security**: authentication, authorization on every object, least-privilege scopes.
9. **Docs**: reference, guide, examples, changelog.

## Review with real users
Before building, ask a potential consumer to complete a task using only the draft description. Where they hesitate is where the design needs work.
`,
        q: [
          mc('What is a good way to keep API reference documentation accurate?', 'Generate it from the machine-readable contract', 'A shared source reduces drift between docs and behaviour.', [
            ['Write it once and never revisit it', 'It will drift from the real behaviour.'],
            ['Remove error descriptions', 'Errors are among the most useful content.'],
            ['Copy it from another company', 'Documentation must describe your API.'],
          ]),
          mc('Why test a draft design with a potential consumer?', 'Their hesitation shows where the design is confusing', 'Real tasks reveal problems early.', [
            ['It replaces security review', 'It does not replace other checks.'],
            ['It makes the server faster', 'It does not affect performance.'],
            ['It removes the need for documentation', 'Documentation is still needed.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 5 assessment · Security, Documentation and Review',
    tasks: [
      mc('Which HTTP status fits a request with a missing or invalid token?', '401 Unauthorized', '401 means the caller is not authenticated.', [
        ['403 Forbidden', '403 is for a known caller who lacks permission.'],
        ['404 Not Found', 'The route exists; the credentials are the problem.'],
        ['409 Conflict', 'There is no state conflict.'],
      ]),
      mc('What is mass assignment?', 'A client sets fields it should not control, such as is_admin, by sending them', 'The server accepts too many properties from the body.', [
        ['Sending many requests at once', 'That describes a flood or batch, not mass assignment.'],
        ['Assigning many ids in a database', 'It concerns request properties.'],
        ['A kind of caching', 'It is a security weakness.'],
      ]),
      mc('Why use least-privilege scopes for tokens?', 'A leaked token can do less damage', 'Narrow permissions limit the impact.', [
        ['They make tokens never expire', 'Scopes do not control lifetime.'],
        ['They remove the need for HTTPS', 'HTTPS is always required.'],
        ['They speed up JSON parsing', 'They are about permissions.'],
      ]),
      mc('Which item is part of good API documentation?', 'A complete request and response example for each operation', 'Examples help developers succeed quickly.', [
        ['Only the server source code', 'Readers need task-oriented documentation.'],
        ['Only a list of status code numbers', 'Context and meaning are needed.'],
        ['Nothing about errors', 'Error documentation is essential.'],
      ]),
      tf('Authentication and authorization mean the same thing.', false, 'This is not correct as stated.', 'Authentication proves who the caller is; authorization decides what that caller may do.'),
      tf('Authorization should be checked on every request, on the server.', true, 'Client-side checks can be bypassed, so the server must enforce permissions.', 'The server must verify permissions for each object and action.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, review this proposed endpoint: "GET /getOrder?id=1001 returns the full database row including internal_cost, and returns 200 with {error: true} when the order does not exist". List at least three problems and the fix for each.',
        scenario: 'You are doing a design review before the endpoint is built.',
        starter: 'I found several problems with this endpoint. First, ',
        minWords: 70,
        checklist: ['URL uses a verb and query id', 'Returns too much data', 'Returns 200 for an error', 'Mentions authorization of the object'],
        modelAnswer: 'I found several problems with this endpoint. First, the URL uses a verb and a query parameter; it should be GET /orders/1001 so the URL names the resource. Second, it returns the full database row including internal_cost, which exposes data the caller should not see; return only the documented fields. Third, it returns 200 with an error flag when the order is missing; it should return 404 with an application/problem+json body. Finally, the design does not say that the server checks the caller owns order 1001, so I would add an authorization check on every request to prevent object-level access to other customers’ orders.',
        rubric: { criteria: [
          crit('url', 'URL design', 'Fixes the verb and id style.', 20, [
            K.any('url', ['/orders/', 'noun', 'verb', 'resource'], 'You fixed the URL design.', 'Suggest GET /orders/1001 and explain the verb problem.'),
          ]),
          crit('data', 'Data exposure', 'Spots excessive data.', 20, [
            K.any('data', ['internal_cost', 'full database row', 'only the', 'expos', 'documented fields'], 'You spotted excessive data.', 'Mention the exposed internal_cost or full row.'),
          ]),
          crit('status', 'Status code', 'Fixes 200 for errors.', 20, [
            K.any('status', ['404', 'problem+json', 'status code'], 'You fixed the error response.', 'Suggest 404 and a problem details body.'),
          ]),
          crit('authz', 'Authorization', 'Mentions an ownership check.', 20, [
            K.any('authz', ['authoriz', 'owns', 'ownership', 'permission'], 'You mentioned authorization.', 'Add an authorization check for the object.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
