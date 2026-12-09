// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") for this course.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'Python Foundations for Analysts', modules: [
    mod(1, 'Python Basics for Data Work', ['Use variables, core data types, lists, dictionaries and f-strings.', 'Control flow with conditions and loops.']),
    mod(2, 'Functions, Files and Environments', ['Write and test small functions.', 'Read and write files, handle errors and use a virtual environment.']),
  ] },
  { n: 2, title: 'SQL for Analysis', modules: [
    mod(3, 'Selecting, Filtering and Aggregating', ['Write SELECT queries with WHERE, ORDER BY and LIMIT.', 'Summarise with GROUP BY and HAVING.']),
    mod(4, 'Joins, CTEs and Window Functions', ['Combine tables with joins and avoid duplicated rows.', 'Use CTEs and window functions for rankings and running totals.']),
  ] },
  { n: 3, title: 'Data Analysis with pandas', modules: [
    mod(5, 'DataFrames, Selection and Grouping', ['Select, filter and sort a DataFrame.', 'Group, aggregate and pivot data.']),
    mod(6, 'Cleaning and Combining Data', ['Handle missing values, types, duplicates and dates.', 'Merge and reshape tables.']),
  ] },
  { n: 4, title: 'Exploring and Visualising Data', modules: [
    mod(7, 'Exploratory Analysis and Statistical Traps', ['Summarise distributions and spot outliers.', 'Recognise correlation, confounding and Simpson’s paradox.']),
    mod(8, 'Drawing Clear Charts', ['Pick a chart type for the question.', 'Build and label a chart with matplotlib.']),
  ] },
  { n: 5, title: 'Reproducible Analysis and Communication', modules: [
    mod(9, 'Notebooks, Scripts, Testing and Version Control', ['Choose between a notebook and a script.', 'Make an analysis repeatable, tested and versioned.']),
    mod(10, 'Communicating Results Responsibly', ['Write a clear finding with caveats.', 'Protect privacy and avoid misleading presentation.']),
  ] },
];
