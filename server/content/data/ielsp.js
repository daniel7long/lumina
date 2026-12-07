// Learning objectives per module. No outline was supplied for this course, so every objective is
// authored ("added") from the published format of the IELTS Academic Speaking test.
const mod = (n, title, added) => ({ n, title, objectives: [], added });
export default [
  { n: 1, title: 'The IELTS Speaking Test', modules: [
    mod(1, 'Format, Timing and Criteria', ['Describe the three parts, timing and the four assessment criteria.', 'Explain how video-call delivery fits the same format.']),
    mod(2, 'Fluency, Pronunciation and Confidence', ['Speak with natural pace and few long pauses.', 'Use stress, rhythm and intonation.']),
  ] },
  { n: 2, title: 'Part 1: Introduction and Interview', modules: [
    mod(3, 'Familiar Topics', ['Answer questions about home, study, work and interests with detail.', 'Extend answers beyond one sentence.']),
    mod(4, 'Extending Short Answers', ['Use a simple answer pattern: answer, reason, example.', 'Use a range of tenses naturally.']),
  ] },
  { n: 3, title: 'Part 2: The Long Turn', modules: [
    mod(5, 'Using the Task Card and One Minute', ['Plan a talk in one minute with keywords.', 'Cover all prompts on the card.']),
    mod(6, 'Speaking for Two Minutes', ['Develop a story with structure and detail.', 'Answer the examiner’s rounding-off questions.']),
  ] },
  { n: 4, title: 'Part 3: Discussion', modules: [
    mod(7, 'Abstract and Opinion Questions', ['Give and support opinions on general issues.', 'Compare, speculate and evaluate.']),
    mod(8, 'Handling Difficult Questions', ['Buy time naturally and recover from a lost word.', 'Use precise vocabulary and complex structures.']),
  ] },
  { n: 5, title: 'Language, Practice and Test Day', modules: [
    mod(9, 'Vocabulary, Grammar and Pronunciation', ['Use topic vocabulary, idiomatic language and collocations accurately.', 'Use a range of structures with control.']),
    mod(10, 'Practice Plan and Test Day', ['Build a weekly routine with self-recording and review.', 'Prepare for in-person or video-call delivery.']),
  ] },
];
