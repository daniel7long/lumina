// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") from the published format of the IELTS Academic Listening test.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'The IELTS Listening Test', modules: [
    mod(1, 'Format, Bands and Timing', ['Describe the four parts, 40 questions and once-only recordings.', 'Explain how raw scores convert to bands.']),
    mod(2, 'Active Listening Skills', ['Read ahead, predict and note keywords.', 'Follow signposts and spot distractors.']),
  ] },
  { n: 2, title: 'Parts 1 and 2: Everyday Situations', modules: [
    mod(3, 'Part 1: A Social Conversation', ['Complete forms and notes with names, numbers and dates.', 'Handle spelling and corrections.']),
    mod(4, 'Part 2: A Talk and Maps', ['Follow a monologue on an everyday topic.', 'Label plans and maps with direction language.']),
  ] },
  { n: 3, title: 'Part 3: Educational Conversations', modules: [
    mod(5, 'Student and Tutor Discussions', ['Follow two main speakers and their opinions.', 'Answer multiple-choice questions on attitude.']),
    mod(6, 'Matching and Opinions', ['Match options to speakers or items.', 'Recognize agreement, disagreement and change of mind.']),
  ] },
  { n: 4, title: 'Part 4: An Academic Lecture', modules: [
    mod(7, 'Following a Lecture', ['Follow the structure of a monologue without a break.', 'Complete notes and summaries.']),
    mod(8, 'Note Completion and Flow Charts', ['Predict word type and complete flow charts and tables.', 'Handle numbers, technical terms and spelling.']),
  ] },
  { n: 5, title: 'Question Types and Test Strategy', modules: [
    mod(9, 'All Six Question Types', ['Apply the best strategy to each of the six question types.', 'Avoid common wrong-answer traps.']),
    mod(10, 'Practice Plan and Test Day', ['Build a weekly listening routine.', 'Prepare for typing answers on computer.']),
  ] },
];
