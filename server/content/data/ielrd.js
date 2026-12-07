// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") from the published format of the IELTS Academic Reading test.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'The IELTS Academic Reading Test', modules: [
    mod(1, 'Format, Bands and Time', ['Describe the three sections, 40 questions and 60-minute timing, and how raw scores convert to bands.', 'Plan time across the three sections.']),
    mod(2, 'Reading Skills and Strategy', ['Use skimming, scanning and close reading.', 'Locate answers using keywords and paraphrase.']),
  ] },
  { n: 2, title: 'Identifying Information and Views', modules: [
    mod(3, 'True, False, Not Given', ['Distinguish True, False and Not Given using the text only.', 'Spot paraphrase and absolute words.']),
    mod(4, 'Yes, No, Not Given', ['Identify the writer’s views and claims.', 'Separate the writer’s opinion from the opinions of others.']),
  ] },
  { n: 3, title: 'Matching Tasks', modules: [
    mod(5, 'Matching Information and Features', ['Match information to paragraphs and statements to features.', 'Handle options that can be used more than once.']),
    mod(6, 'Matching Headings and Sentence Endings', ['Choose headings by main idea.', 'Complete sentence endings using grammar and meaning.']),
  ] },
  { n: 4, title: 'Completion Tasks', modules: [
    mod(7, 'Sentence, Summary, Note and Table Completion', ['Follow the word limit and copy words exactly from the text.', 'Predict the word type for each gap.']),
    mod(8, 'Diagram Labels and Short Answers', ['Complete diagram labels from a description.', 'Write short answers within the word limit.']),
  ] },
  { n: 5, title: 'Multiple Choice and Test Strategy', modules: [
    mod(9, 'Multiple Choice Questions', ['Eliminate distractors by returning to the text.', 'Handle questions that ask for more than one answer.']),
    mod(10, 'Timing, Review and Practice Plan', ['Manage 60 minutes without extra transfer time on computer.', 'Build a weekly practice routine with error analysis.']),
  ] },
];
