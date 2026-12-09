import { mc, tf, wr } from '../builder.js';
import { K, crit } from '../helpers.js';

export default {
  summary: 'Explore data, recognise statistical traps and draw clear, honest charts.',
  modules: {
    7: {
      summary: 'Exploratory analysis and statistical traps.',
      sessions: [{
        t: 'Look before you conclude',
        s: 'Summarise distributions, find outliers and avoid correlation and aggregation traps.',
        md: `
## Explore first
**Exploratory data analysis (EDA)** means looking at the data before modelling or reporting: distributions, ranges, missing values, odd values and relationships. It prevents embarrassing mistakes.

## Centre and spread
\`\`\`python
import pandas as pd

s = pd.Series([10, 12, 11, 13, 12, 95])
print(s.mean(), s.median(), round(s.std(), 1))
\`\`\`
The mean is 25.5 but the median is 12. One extreme value (95) pulls the mean far from a typical value. When data are skewed or have outliers, report the **median** and show the distribution.

## Outliers
\`\`\`python
q1, q3 = s.quantile([0.25, 0.75])
iqr = q3 - q1
print(q1, q3, iqr, (s > q3 + 1.5 * iqr).tolist())
\`\`\`
The 1.5 × IQR rule flags 95. A flagged value is a **question, not a verdict**: is it a typing error (9.5 entered as 95), a real rare event, or a different population? Investigate before removing, and document what you did.

## Correlation is not causation
Two variables can move together because:
1. One causes the other,
2. A third variable (a **confounder**) affects both, or
3. By chance.
Ice-cream sales and sunburn rise together because of sunny weather, not because ice cream burns skin. Only well-designed experiments, or careful causal methods, support causal claims.

## Simpson’s paradox
A trend in each subgroup can reverse when the groups are combined.
\`\`\`python
d = pd.DataFrame({
    "version": ["A", "A", "B", "B"],
    "device": ["desktop", "mobile", "desktop", "mobile"],
    "visitors": [10, 100, 100, 10],
    "conversions": [9, 20, 80, 1],
})
d["rate"] = d["conversions"] / d["visitors"]
print(d)

t = d.groupby("version")[["conversions", "visitors"]].sum()
t["rate"] = t["conversions"] / t["visitors"]
print(t.round(3))
\`\`\`
Version A converts better on desktop (90% against 80%) **and** on mobile (20% against 10%), yet B looks far better overall (73.6% against 26.4%). The reason is the mix: B was shown mostly to the high-converting desktop group, and A mostly to mobile. Always ask whether the groups being compared are **comparable**.

## Other common traps
- **Survivorship bias**: analysing only the cases that survived a filter.
- **Averaging averages**: the mean of group means is not the overall mean unless the groups are equal in size.
- **Small samples**: small groups give noisy rates.
- **Multiple comparisons**: testing many things finds false "discoveries" by chance.
- **Data leakage**: using information that would not be available at decision time.

## A habit
For every surprising result, ask: *Is the data right? Is the comparison fair? Could something else explain it?*
`,
        q: [
          mc('Why is the median often better than the mean for data with outliers?', 'The median is not pulled by extreme values', 'A single extreme value can move the mean a lot.', [
            ['The median is always larger', 'It can be larger or smaller.'],
            ['The mean cannot be computed with outliers', 'It can, but it may mislead.'],
            ['The median uses every value equally', 'The median depends on the middle position, not every value’s size.'],
          ]),
          mc('What does Simpson’s paradox show?', 'A trend in subgroups can reverse after combining them', 'The mix of groups can change the overall rate.', [
            ['Averages are always wrong', 'Averages are fine when groups are comparable.'],
            ['Larger samples are always worse', 'Larger samples are generally more reliable.'],
            ['Correlation proves causation', 'It does not.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Drawing clear charts.',
      sessions: [{
        t: 'Choose the right chart and build it',
        s: 'Pick a chart for the question and label it with matplotlib.',
        md: `
## Start from the question
| Question | Good chart |
| --- | --- |
| How does a value change over time? | Line chart |
| Which category is bigger? | Bar chart (start the axis at zero) |
| What is the shape of the data? | Histogram or box plot |
| How are two numbers related? | Scatter plot |
| What are the parts of a whole (few parts)? | Stacked bar or a simple labelled bar |

Avoid 3-D effects, decorative colours and pie charts with many slices.

## A bar chart with matplotlib
\`\`\`python
import matplotlib
matplotlib.use("Agg")            # draw without a display window
import matplotlib.pyplot as plt

regions = ["East", "South", "West"]
revenue = [470, 0, 90]

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.bar(regions, revenue, color="#2b6cb0")
ax.set_title("Paid revenue by region, Jan to Mar 2026")
ax.set_ylabel("Revenue (currency units)")
ax.set_ylim(bottom=0)
for i, v in enumerate(revenue):
    ax.text(i, v + 8, str(v), ha="center")
fig.tight_layout()
fig.savefig("revenue_by_region.png", dpi=150)
\`\`\`
East has 470 (Ana 350 and Chen 120), West has 90 (Ben\u2019s refunded order of 200 is excluded because only paid orders count) and South has 0.

## Line chart
\`\`\`python
months = ["Jan", "Feb", "Mar"]
monthly = [200, 270, 90]
fig, ax = plt.subplots(figsize=(6, 3.5))
ax.plot(months, monthly, marker="o")
ax.set_title("Paid revenue by month")
ax.set_ylabel("Revenue")
fig.tight_layout()
fig.savefig("monthly.png", dpi=150)
\`\`\`
Note that March contains only one order (dated 1 March) in this example. **Partial periods** can look like a collapse. Mark or exclude them.

## Honest charts
1. **Start bar charts at zero.** A truncated axis exaggerates differences.
2. **Label** the title, axes and units, and say where the data came from.
3. **Use colour with purpose**, and keep it readable for colour-blind viewers (add labels or patterns).
4. **One message per chart.** Put the conclusion in the title: "Revenue peaked in February".
5. **Show uncertainty or sample size** when groups are small.
6. **Keep the same scale** when comparing charts side by side.

## Accessibility
Write alt text that describes the finding, not just "a bar chart". Make sure text is large enough and contrast is sufficient.
`,
        q: [
          mc('Which chart is best for showing how a value changes over time?', 'A line chart', 'Lines show trends across ordered points.', [
            ['A pie chart', 'Pie charts show parts of a whole, not trends.'],
            ['A 3-D bar chart', '3-D effects distort values.'],
            ['A word cloud', 'A word cloud does not show numeric change.'],
          ]),
          mc('Why should a bar chart start at zero?', 'Bar length encodes the value, so a truncated axis exaggerates differences', 'A cut axis misleads the eye.', [
            ['Because matplotlib refuses other limits', 'It allows other limits.'],
            ['Because zero is a lucky number', 'The reason is honest comparison.'],
            ['Because bars are always blue', 'Colour is unrelated.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Exploring and Visualising Data',
    tasks: [
      mc('A salary column has a mean of 90,000 and a median of 62,000. What does this suggest?', 'The data are skewed by some very high values', 'The mean is pulled above the median by large values.', [
        ['The data are perfectly symmetric', 'In symmetric data the mean and median are close.'],
        ['The median must be wrong', 'The median is a valid statistic.'],
        ['There are no outliers', 'The gap points to high values.'],
      ]),
      mc('Ice-cream sales and sunburn cases rise together. What is the best explanation?', 'A confounder (hot sunny weather) affects both', 'The weather drives both variables.', [
        ['Ice cream causes sunburn', 'There is no causal mechanism.'],
        ['Sunburn causes ice-cream sales', 'The weather is the more plausible shared cause.'],
        ['The data must be fake', 'Correlations like this are real; the interpretation is the issue.'],
      ]),
      mc('Which is an example of survivorship bias?', 'Studying only companies that still exist today to learn what makes companies succeed', 'Failed companies are missing from the sample.', [
        ['Using the median instead of the mean', 'That is a choice of statistic.'],
        ['Plotting data on a line chart', 'That is a chart choice.'],
        ['Sorting a table', 'Sorting does not create bias.'],
      ]),
      mc('Which chart title is the most useful?', 'Paid revenue peaked in February at 270', 'It states the finding and the measure.', [
        ['Chart 1', 'It says nothing.'],
        ['Revenue', 'It names the measure but not the finding or period.'],
        ['Data', 'It is not informative.'],
      ]),
      tf('An outlier should always be deleted.', false, 'This is not correct as stated.', 'Investigate it first: it may be an error or an important real case. Document any removal.'),
      tf('Partial time periods can make a line chart look like a sudden drop.', true, 'An incomplete last period contains less data than full ones.', 'Mark or exclude partial periods.'),
      wr({
        points: 20,
        prompt: 'In about 80–120 words, explain why version B of a web page can look better overall even though version A converts better on both desktop and mobile, and how you would check and report this.',
        scenario: 'A manager wants to ship version B because its overall conversion rate is much higher.',
        starter: 'This pattern is called Simpson’s paradox. ',
        minWords: 70,
        checklist: ['Names Simpson’s paradox or the mix of groups', 'Explains the unequal traffic split', 'Says how to check by segment', 'Recommends a fair comparison'],
        modelAnswer: 'This pattern is called Simpson’s paradox. The overall rate depends on the mix of visitors: version B was shown mostly to desktop visitors, who convert at a high rate, while version A was shown mostly to mobile visitors, who convert at a lower rate. Within each device, A is better. I would check the conversion rate by segment, look at how many visitors each group received, and report the segmented results with the sample sizes. To compare the versions fairly, the test should assign visitors to A and B at random so that both receive the same mix of devices.',
        rubric: { criteria: [
          crit('name', 'Concept', 'Names the paradox or group mix.', 25, [
            K.any('name', ['simpson', 'mix', 'composition', 'confound'], 'You named the concept.', 'Name Simpson’s paradox or the group mix.'),
          ]),
          crit('split', 'Unequal split', 'Explains the traffic split.', 20, [
            K.any('split', ['mostly', 'more desktop', 'more mobile', 'traffic', 'visitors', 'unequal', 'share'], 'You explained the unequal split.', 'Explain that the versions got different traffic mixes.'),
          ]),
          crit('seg', 'Segment check', 'Checks by segment.', 20, [
            K.any('seg', ['segment', 'by device', 'within each', 'each device', 'break down'], 'You checked by segment.', 'Say you break the results down by device.'),
          ]),
          crit('fair', 'Fair comparison', 'Recommends a fair comparison.', 15, [
            K.any('fair', ['random', 'same mix', 'fair', 'sample size', 'sample sizes'], 'You recommended a fair comparison.', 'Recommend random assignment or equal mixes.'),
          ]),
          crit('length', 'Length', 'Writes at least 70 words.', 20, [
            K.words('len', 70, 'Your answer has enough detail.', 'Add more detail to reach about 80 words.'),
          ]),
        ] },
      }),
    ],
  },
};
