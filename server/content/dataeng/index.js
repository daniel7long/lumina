import { buildCourse } from '../builder.js';
import data from '../data/dataeng.js';
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';

export const dataEngineeringCourse = buildCourse({
  prefix: 'dena',
  meta: {
    title: 'Data Engineering',
    subtitle: 'Design, build and operate reliable data pipelines.',
    description:
      'An introduction to data engineering: how data moves from source systems to people and models who need it. Learn the data lifecycle, data modelling with star schemas, ingestion patterns (full load, incremental load and change data capture), file formats and storage (data lakes, warehouses, lakehouses), transformation with SQL and distributed engines, orchestration with workflow tools such as Apache Airflow, data quality and observability, and security, governance and cost. The course is tool-neutral and uses SQL and short Python examples that were run in the authoring environment where practical. Tools and versions change quickly: check current documentation. Tool names are trademarks of their owners and the course is not affiliated with them. The material is authored draft text that needs expert review. Each unit ends with an assessment rated from A+ to C.',
    category: 'Computer Science & Programming',
    level: 'Intermediate',
    coverTheme: 'amber',
  },
  data,
  units: { 1: unit1, 2: unit2, 3: unit3, 4: unit4, 5: unit5 },
});
