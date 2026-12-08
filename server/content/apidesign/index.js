import { buildCourse } from '../builder.js';
import data from '../data/apidesign.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const apiDesignCourse = buildCourse({
  prefix: 'apid',
  meta: {
    title: 'API Design',
    subtitle: 'Design clear, consistent and safe HTTP APIs.',
    description:
      'A practical course on designing HTTP APIs that other developers can understand, use and trust. Learn how HTTP semantics (methods, status codes, idempotency, caching) shape an API, how to model resources and name URLs, how to write a contract in OpenAPI and return errors as RFC 9457 problem details, and how to handle pagination, versioning, retries, rate limits, security and documentation. Examples use JSON over HTTP and are language-neutral. The material is authored draft text based on public standards (RFC 9110, RFC 9457, OpenAPI 3.2) and needs expert review before it is relied on; check the standards for current details. Each module has a short session with quizzes and immediate feedback, and each unit ends with an assessment rated from A+ to C.',
    category: 'Computer Science & Programming',
    level: 'Intermediate',
    coverTheme: 'teal',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
