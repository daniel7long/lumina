import { buildCourse } from '../builder.js';
import data from '../data/ielsp.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const ieltsSpeakingCourse = buildCourse({
  prefix: 'ielsp',
  meta: {
    title: 'IELTS Speaking',
    subtitle: 'Prepare for the Speaking test of the IELTS.',
    description:
      'Independent preparation for the IELTS Speaking test, based on the format published by IELTS (a recorded face-to-face interview with an examiner, 11–14 minutes, three parts) and the four public assessment criteria. Learn what happens in Part 1 (introduction and interview), Part 2 (the long turn) and Part 3 (discussion), and practice fluency, vocabulary, grammar and pronunciation. Lumina cannot record or score your speech, so lessons are text-based: say each answer aloud, record yourself on your phone and compare with the model answers and checklists. Speaking can also be delivered by video call (for example in IELTS Online), with the same format. Written planning tasks are checked by a simple keyword checklist and are not scored like the real test. This is not an official IELTS product and is not affiliated with or endorsed by IELTS, the British Council, IDP or Cambridge University Press and Assessment; IELTS is a registered trademark of its owners. Each unit ends with an assessment rated from A+ to C.',
    category: 'Language and Speech',
    level: 'Intermediate to advanced (B1–C1)',
    coverTheme: 'violet',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
