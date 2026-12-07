// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") from the published format of the IELTS Academic Writing test.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'The IELTS Academic Writing Test', modules: [
    mod(1, 'Format, Timing and Criteria', ['Describe the two tasks, word counts, timing and the four assessment criteria.', 'Explain why Task 2 carries more weight than Task 1.']),
    mod(2, 'Grammar and Academic Style', ['Use formal style and varied sentence structures.', 'Avoid common errors in agreement, tense and punctuation.']),
  ] },
  { n: 2, title: 'Task 1: Describing Data', modules: [
    mod(3, 'Reading and Summarizing Visual Data', ['Identify key features and write an overview.', 'Select and compare data accurately.']),
    mod(4, 'Language for Trends and Comparisons', ['Use precise trend and comparison language.', 'Use tenses correctly for past, present and future data.']),
  ] },
  { n: 3, title: 'Task 1: Processes and Maps', modules: [
    mod(5, 'Describing a Process', ['Describe stages in order using passive voice and sequencing language.', 'Write an overview of a process.']),
    mod(6, 'Describing Maps and Changes', ['Describe location and change over time.', 'Use prepositions of place and direction.']),
  ] },
  { n: 4, title: 'Task 2: Essay Types and Structure', modules: [
    mod(7, 'Understanding the Question', ['Identify the essay type: opinion, discussion, problem and solution, two-part question.', 'Plan a clear position.']),
    mod(8, 'Introductions, Paragraphs and Conclusions', ['Write a clear introduction and conclusion.', 'Build a body paragraph with a topic sentence, explanation and example.']),
  ] },
  { n: 5, title: 'Task 2 Development and Review', modules: [
    mod(9, 'Developing Ideas and Cohesion', ['Support ideas with explanation and examples.', 'Use cohesive devices without overusing them.']),
    mod(10, 'Editing, Timing and Practice Plan', ['Use a time plan and an error checklist.', 'Build a weekly practice routine.']),
  ] },
];
