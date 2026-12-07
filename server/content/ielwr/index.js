import { buildCourse } from '../builder.js';
import data from '../data/ielwr.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const ieltsWritingCourse = buildCourse({
  prefix: 'ielwr',
  meta: {
    title: 'IELTS Writing',
    subtitle: 'Prepare for the Academic Writing test of the IELTS.',
    description:
      'Independent preparation for the IELTS Academic Writing test, based on the format published by IELTS (two tasks in 60 minutes, Task 1 of at least 150 words describing visual information and Task 2 of at least 250 words responding to a point of view, argument or problem, with Task 2 counting twice as much) and the four public assessment criteria. Practice describing graphs, tables, processes and maps, and writing clear, developed essays. Written practice tasks are checked by a simple keyword checklist and are not scored like the real test; compare your writing with the model answers and ask a teacher for feedback. Memorised templates are discouraged. All prompts and model answers are original. This is not an official IELTS product and is not affiliated with or endorsed by IELTS, the British Council, IDP or Cambridge University Press and Assessment; IELTS is a registered trademark of its owners. Each unit ends with an assessment rated from A+ to C.',
    category: 'Language and Speech',
    level: 'Intermediate to advanced (B1–C1)',
    coverTheme: 'amber',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
