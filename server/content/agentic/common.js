import { wr } from '../builder.js';
import { K, crit } from '../helpers.js';

/**
 * Written task with a keyword rubric. groups: [[id, label, [keywords], weight, passText, failText], …].
 * A length criterion worth 20 points is added; group weights should add up to 80.
 */
export function wtask({ prompt, scenario, starter, minWords, checklist, modelAnswer, groups }) {
  return wr({
    points: 20,
    prompt,
    scenario,
    starter,
    minWords,
    checklist,
    modelAnswer,
    rubric: {
      criteria: [
        ...groups.map(([id, label, kws, weight, pass, fail]) =>
          crit(id, label, label, weight, [K.any(id, kws, pass, fail)])),
        crit('length', 'Length', `Writes at least ${minWords} words.`, 20, [
          K.words('len', minWords, 'Your answer has enough detail.', `Add more detail to reach about ${minWords} words.`),
        ]),
      ],
    },
  });
}
