import { buildCourse } from '../builder.js';
import data from '../data/ielrd.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const ieltsReadingCourse = buildCourse({
  prefix: 'ielrd',
  meta: {
    title: 'IELTS Reading',
    subtitle: 'Prepare for the Academic Reading test of the IELTS.',
    description:
      'Independent preparation for the IELTS Academic Reading test, based on the format published by IELTS (three sections, 40 questions, 60 minutes, 11 question types) and the 1–9 band scale. Learn the question types one family at a time (True/False/Not Given and Yes/No/Not Given, matching tasks, completion tasks and multiple choice), then practice the skills each one tests. IELTS is now mostly delivered on computer, but the Reading test content and scoring follow the same published format. All practice texts and questions are original. This is not an official IELTS product and is not affiliated with or endorsed by IELTS, the British Council, IDP or Cambridge University Press and Assessment; IELTS is a registered trademark of its owners. Each unit ends with an assessment rated from A+ to C.',
    category: 'Language and Speech',
    level: 'Intermediate to advanced (B1–C1)',
    coverTheme: 'rose',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
