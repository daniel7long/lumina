// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") for this course.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'Foundations of Data Engineering', modules: [
    mod(1, 'The Data Lifecycle and the Engineer’s Role', ['Describe the stages of the data lifecycle.', 'Compare batch and streaming, and OLTP and OLAP systems.']),
    mod(2, 'Data Modelling for Analytics', ['Explain normalisation and when to denormalise.', 'Design a star schema with facts and dimensions.']),
  ] },
  { n: 2, title: 'Ingestion and Storage', modules: [
    mod(3, 'Ingestion Patterns and File Formats', ['Compare full loads, incremental loads and change data capture.', 'Choose between CSV, JSON and columnar formats such as Parquet.']),
    mod(4, 'Lakes, Warehouses and Lakehouses', ['Distinguish a data lake, a data warehouse and a lakehouse.', 'Use partitioning and table formats sensibly.']),
  ] },
  { n: 3, title: 'Transformation and Processing', modules: [
    mod(5, 'Transforming Data with SQL', ['Write idempotent transformations and layered models.', 'Handle late data and duplicates.']),
    mod(6, 'Distributed Processing and Streaming', ['Explain partitions, shuffles and skew.', 'Describe event time, windows and delivery guarantees.']),
  ] },
  { n: 4, title: 'Orchestration and Reliability', modules: [
    mod(7, 'Orchestrating Pipelines', ['Model a pipeline as a DAG of tasks.', 'Use schedules, retries, backfills and idempotency.']),
    mod(8, 'Data Quality and Observability', ['Write data quality checks and tests.', 'Monitor freshness, volume and lineage.']),
  ] },
  { n: 5, title: 'Operating Data Platforms', modules: [
    mod(9, 'Security, Privacy, Governance and Cost', ['Apply least privilege, masking and retention.', 'Control cost with partitioning, lifecycle rules and monitoring.']),
    mod(10, 'Designing a Pipeline End to End', ['Turn requirements into a pipeline design.', 'Review a design with a checklist.']),
  ] },
];
