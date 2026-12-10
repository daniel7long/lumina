import { buildCourse } from '../builder.js';
import data from '../data/aipolicyap.js';
import u1 from './unit1.js';
import u2 from './unit2.js';
import u3 from './unit3.js';
import u4 from './unit4.js';
import u5 from './unit5.js';
import u6 from './unit6.js';
import u7 from './unit7.js';
import u8 from './unit8.js';
import u9 from './unit9.js';
import u10 from './unit10.js';
import u11 from './unit11.js';
import u12 from './unit12.js';
import u13 from './unit13.js';
import u14 from './unit14.js';
import u15 from './unit15.js';
import u16 from './unit16.js';

export const aiPolicyApCourse = buildCourse({
  prefix: 'aipa',
  lessonWord: 'Chapter',
  meta: {
    title: 'AI Policies in Asia-Pacific',
    subtitle: 'A country-by-country guide to how Asia-Pacific governments approach artificial intelligence.',
    description:
      'Each unit covers one country or region in turn: mainland China, Hong Kong, Macao, Taiwan, Japan, South Korea, Singapore, India, Australia, New Zealand, Vietnam, Indonesia, Malaysia, Thailand and the Philippines. For each one you learn what the main laws, strategies and guidelines are, which bodies lead, what is binding and what is voluntary, and what is still only a draft. A final unit compares the approaches. The status described is as of December 2026, drawn from public sources, and policy in this area changes fast, so always check the official source. The material is authored draft text for learning, is not legal advice, and needs expert review. Names of laws and agencies belong to their owners and this course is unofficial. Each chapter has a short session with quizzes and immediate feedback, and each unit ends with an assessment rated from A+ to C.',
    category: 'Social Sciences',
    level: 'Intermediate',
    coverTheme: 'rose',
  },
  data,
  units: { 1: u1, 2: u2, 3: u3, 4: u4, 5: u5, 6: u6, 7: u7, 8: u8, 9: u9, 10: u10, 11: u11, 12: u12, 13: u13, 14: u14, 15: u15, 16: u16 },
});
