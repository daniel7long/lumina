import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Model resources with clear URLs and representations, then design list endpoints with filtering, sorting and pagination.',
  modules: {
    3: {
      summary: 'Resources, URLs and representations.',
      sessions: [{
        t: 'Nouns, URLs and consistent JSON',
        s: 'Turn a domain into resources and name them clearly.',
        md: `
## Think in resources
A **resource** is a thing your API exposes: a book, an order, a user. A URL **identifies** a resource; the **method** says what to do with it. This is why URLs usually contain **nouns**, not verbs.

| Less clear | Clearer |
| --- | --- |
| POST /createBook | POST /books |
| GET /getBook?id=42 | GET /books/42 |
| POST /deleteBook/42 | DELETE /books/42 |

## Naming rules of thumb
- Use **plural nouns** for collections: \`/books\`, \`/books/42\`.
- Use **lowercase** and hyphens: \`/reading-lists\`.
- Show **hierarchy** only when ownership is real: \`/authors/7/books\`.
- Keep nesting shallow (about two levels). Deep paths such as \`/a/1/b/2/c/3/d/4\` are hard to use.
- Do not put file extensions or implementation details in the path.

## Actions that do not fit
Some operations are not simple changes of state, such as *send a receipt* or *cancel an order*. Options:
1. Model the result as a resource: \`POST /orders/7/cancellations\`.
2. Use a clearly named sub-resource for an action: \`POST /orders/7/refund\`.
Pick one convention and **apply it consistently**.

## Representations
The client does not receive the resource itself, but a **representation** of it, usually JSON.
\`\`\`json
{
  "id": "42",
  "title": "Dune",
  "author": { "id": "7", "name": "Frank Herbert" },
  "published_year": 1965,
  "created_at": "2026-03-01T09:30:00Z"
}
\`\`\`

### Representation rules
- **One naming style** for fields (snake_case or camelCase, not both).
- **ISO 8601** timestamps with an explicit zone, such as 2026-03-01T09:30:00Z.
- **Strings for ids**, so you can change their format later.
- **Consistent null handling**: decide whether missing and null mean different things.
- Do not expose database internals.

## Identifiers
Stable, opaque ids (a UUID or a random string) are safer than guessable sequential numbers when resources are sensitive, but ids alone are **not** a security mechanism. Always check authorization.
`,
        q: [
          mc('Which URL and method best deletes the book with id 42?', 'DELETE /books/42', 'The URL names the resource and the method names the action.', [
            ['POST /deleteBook/42', 'It puts a verb in the URL and ignores the method meaning.'],
            ['GET /books/42/delete', 'GET must not change state.'],
            ['DELETE /book', 'It does not identify which book.'],
          ]),
          mc('Which timestamp format is the best default in JSON representations?', 'ISO 8601 with a time zone, such as 2026-03-01T09:30:00Z', 'It is unambiguous and sorts correctly.', [
            ['03/01/26', 'The order of day and month is ambiguous and the zone is missing.'],
            ['Tomorrow morning', 'It cannot be parsed by programs.'],
            ['A local time without a zone', 'Without a zone, different clients read it differently.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Collections, filtering, sorting and pagination.',
      sessions: [{
        t: 'List endpoints that scale',
        s: 'Filter, sort and page through large collections safely.',
        md: `
## Never return unbounded lists
A collection can grow from ten items to ten million. A list endpoint that returns everything will eventually time out. Always **limit** the result size, even if you set a default.

## Filtering and sorting
Use **query parameters**:
\`\`\`http
GET /books?author_id=7&published_after=1960&sort=-published_year
\`\`\`
- Name filters after the **field** they filter.
- Document the allowed values and the default sort.
- A leading minus (\`-published_year\`) is a common convention for descending order; choose one and document it.
- Reject unknown or invalid parameters with a clear error rather than ignoring them silently.

## Pagination styles
| Style | Request | Strength | Weakness |
| --- | --- | --- | --- |
| Offset and limit | \`?offset=40&limit=20\` | Simple, allows jumping to a page | Slow on huge tables, and items can be skipped or repeated if data changes |
| Cursor | \`?cursor=abc&limit=20\` | Stable with changing data, scales well | Cannot jump to an arbitrary page |
| Page number | \`?page=3&size=20\` | Easy for humans | Same issues as offset |

## Cursor example
\`\`\`json
{
  "data": [ { "id": "41" }, { "id": "42" } ],
  "next_cursor": "eyJpZCI6IjQyIn0",
  "has_more": true
}
\`\`\`
The client sends \`next_cursor\` to get the next page. Treat the cursor as **opaque**: clients must not parse it, so you can change how it is built.

## Links
Some APIs return a **Link** header (see RFC 8288) with \`rel="next"\`, or put the links in the body. Either way, let clients follow links instead of building URLs.

## Total counts
\`total_count\` is useful but can be **expensive** on large data. Offer it only when needed, or document that it is approximate.

## Stable ordering
Pagination needs a **deterministic sort**. Sort by a unique field (or add the id as a tie-breaker), or pages may overlap.
`,
        q: [
          mc('Why can offset pagination skip or repeat items?', 'Items can be inserted or deleted between page requests, shifting positions', 'Offsets count positions, which change when data changes.', [
            ['Because offsets are not allowed in URLs', 'Query parameters are allowed; the issue is changing data.'],
            ['Because JSON cannot hold lists', 'JSON can hold arrays.'],
            ['Because HTTP caches the whole table', 'HTTP does not cache a database table.'],
          ]),
          mc('Why should clients treat a cursor as opaque?', 'So the server can change how cursors are built without breaking clients', 'Opaque values keep the contract small.', [
            ['Because cursors are encrypted by HTTP', 'Cursors are ordinary values; opacity is a design rule.'],
            ['Because cursors must be numbers', 'They can be any string.'],
            ['Because clients cannot send query parameters', 'Clients can send query parameters.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Modelling Resources',
    tasks: [
      mc('Which collection URL follows common naming conventions?', '/reading-lists', 'It uses a lowercase plural noun with a hyphen.', [
        ['/getReadingLists', 'It uses a verb and mixed case.'],
        ['/ReadingList', 'It uses capitals and a singular noun for a collection.'],
        ['/reading_lists.php', 'It leaks an implementation detail in the extension.'],
      ]),
      mc('Which representation choice is best for a creation time?', '"created_at": "2026-03-01T09:30:00Z"', 'It is ISO 8601 with a zone.', [
        ['"created_at": "1/3/26"', 'It is ambiguous and has no zone.'],
        ['"createdAt": "recently"', 'It cannot be parsed.'],
        ['"date": "March"', 'It lacks the day, time and zone.'],
      ]),
      mc('A list endpoint currently returns every order. What is the main risk?', 'It will become slow or time out as the data grows', 'Unbounded results do not scale.', [
        ['It will return too few orders', 'The risk is too much data, not too little.'],
        ['It will break JSON syntax', 'Syntax is unaffected by size.'],
        ['It will change the status code to 404', 'Size does not change the status code by itself.'],
      ]),
      mc('Which pagination style handles frequently changing data best?', 'Cursor pagination', 'A cursor marks a place in the ordered data instead of a position number.', [
        ['Offset pagination', 'Offsets shift when items are added or removed.'],
        ['Page-number pagination', 'It uses positions like offsets.'],
        ['No pagination', 'It does not scale.'],
      ]),
      tf('A URL that includes a verb, such as /createBook, is the recommended style.', false, 'This is not correct as stated.', 'URLs should identify resources with nouns; the HTTP method carries the action.'),
      tf('A paginated list needs a deterministic sort order.', true, 'A stable order prevents overlapping or missing items between pages.', 'Without a deterministic order, items can appear on two pages or on none.'),
      wr({
        points: 20,
        prompt: 'Design the list endpoint for a library API in about 80–120 words. Give the request URL with at least one filter, a sort and pagination, and describe the response fields that let the client get the next page.',
        scenario: 'The library has a collection of 2 million loans. A mobile app shows each user their loans.',
        starter: 'The list endpoint is GET /loans with query parameters. ',
        minWords: 70,
        checklist: ['A URL with filter, sort and pagination', 'A response with a way to get the next page', 'A limit on page size', 'A reason for the pagination style'],
        modelAnswer: 'The list endpoint is GET /loans with query parameters, for example GET /loans?member_id=7&status=active&sort=-due_date&limit=20. The server enforces a maximum limit so a client cannot request everything at once. Because loans change often and the table is large, I choose cursor pagination. The response contains a data array, a next_cursor string and a has_more flag, and the client sends the cursor back as ?cursor=... to get the next page. The cursor is opaque so the server can change how it is built later. Results are sorted by due date with the loan id as a tie-breaker, so pages never overlap.',
        rubric: { criteria: [
          crit('url', 'Request design', 'Gives a URL with filter, sort and a limit.', 30, [
            K.any('url', ['?', 'filter', 'sort', 'status'], 'You gave query parameters.', 'Show a URL with filter and sort parameters.'),
            K.any('limit', ['limit', 'page size', 'maximum'], 'You limited the page size.', 'Mention a limit or maximum page size.'),
          ]),
          crit('next', 'Next page', 'Explains how the client gets the next page.', 30, [
            K.any('next', ['cursor', 'next', 'offset', 'link', 'has_more'], 'You described the next page.', 'Describe a cursor, offset or link.'),
          ]),
          crit('why', 'Reasoning', 'Explains the choice.', 20, [
            K.any('why', ['because', 'since', 'so ', 'scale', 'changes'], 'You gave a reason.', 'Explain your pagination choice with because or so.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
