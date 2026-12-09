import { buildCourse } from '../builder.js';
import data from '../data/analystprog.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const analystProgrammingCourse = buildCourse({
  prefix: 'anpr',
  meta: {
    title: 'Analyst Programming',
    subtitle: 'Python, SQL and pandas for turning raw data into reliable answers.',
    description:
      'A practical programming course for data analysts. Learn the Python you need for analysis, write SQL to select, join and summarise data, clean and reshape tables with pandas 3, explore data and avoid common statistical traps, draw clear charts, and make an analysis reproducible and ready to share. Examples use small invented tables, and the code was run in the course-authoring environment (Python 3 with pandas 3.0 and SQLite). Tools change: check the pandas, Python and SQL documentation for your version. The material is authored draft text that needs expert review. Each module has a short session with quizzes and immediate feedback, and each unit ends with an assessment rated from A+ to C.',
    category: 'Data Science and Causal Reasoning',
    level: 'Intermediate',
    coverTheme: 'blue',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
