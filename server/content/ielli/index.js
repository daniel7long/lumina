import { buildCourse } from '../builder.js';
import data from '../data/ielli.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const ieltsListeningCourse = buildCourse({
  prefix: 'ielli',
  meta: {
    title: 'IELTS Listening',
    subtitle: 'Prepare for the Listening test of the IELTS.',
    description:
      'Independent preparation for the IELTS Listening test, based on the format published by IELTS (four parts, 40 questions, about 30 minutes, recordings played once, six question types) and the 1–9 band scale. Learn what each part sounds like and the skills it tests, from everyday conversations to academic lectures, and practice form completion, multiple choice, matching, map and diagram labelling and short answers. Lumina has no audio, so listening scripts appear as transcripts: ask a friend to read them aloud once, or use text-to-speech, and answer before you read the script. All practice material is original. This is not an official IELTS product and is not affiliated with or endorsed by IELTS, the British Council, IDP or Cambridge University Press and Assessment; IELTS is a registered trademark of its owners. Each unit ends with an assessment rated from A+ to C.',
    category: 'Language and Speech',
    level: 'Intermediate to advanced (B1–C1)',
    coverTheme: 'slate',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
