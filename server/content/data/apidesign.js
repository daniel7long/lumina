// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") for this course.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'HTTP and Resource Foundations', modules: [
    mod(1, 'What an API Is and How HTTP Works', ['Explain what an API contract is and who its consumers are.', 'Describe requests, responses, methods, status codes and headers.']),
    mod(2, 'Methods, Safety and Idempotency', ['Choose the right method for an operation.', 'Explain safe and idempotent methods and why they matter for retries.']),
  ] },
  { n: 2, title: 'Modelling Resources', modules: [
    mod(3, 'Resources, URLs and Representations', ['Identify resources and name them with nouns and consistent URLs.', 'Design JSON representations with stable field names.']),
    mod(4, 'Collections, Filtering, Sorting and Pagination', ['Design list endpoints with filtering and sorting.', 'Compare offset and cursor pagination.']),
  ] },
  { n: 3, title: 'Contracts and Errors', modules: [
    mod(5, 'Describing an API with OpenAPI', ['Read and write a basic OpenAPI description.', 'Use schemas and examples to make a contract testable.']),
    mod(6, 'Errors, Status Codes and Problem Details', ['Map failures to correct status codes.', 'Return RFC 9457 problem details consistently.']),
  ] },
  { n: 4, title: 'Evolution and Reliability', modules: [
    mod(7, 'Versioning and Backward Compatibility', ['Distinguish breaking from non-breaking changes.', 'Compare versioning strategies and plan deprecation.']),
    mod(8, 'Retries, Idempotency Keys, Caching and Rate Limits', ['Make unsafe operations safe to retry.', 'Use ETags, conditional requests and rate-limit responses.']),
  ] },
  { n: 5, title: 'Security, Documentation and Review', modules: [
    mod(9, 'Authentication, Authorization and API Security', ['Differentiate authentication from authorization.', 'Apply common protections against typical API vulnerabilities.']),
    mod(10, 'Documentation and Design Review', ['Write documentation developers can use.', 'Review a design with a checklist.']),
  ] },
];
