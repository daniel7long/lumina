import { mc, tf } from '../builder.js';
import { wtask } from './common.js';

export default {
  summary: 'Agents fail in new ways. Learn to evaluate outcomes and trajectories, trace runs, set budgets, retry safely and keep actions idempotent.',
  modules: {
    7: {
      summary: 'Outcome checks, trajectory checks and a regression set.',
      sessions: [{
        t: 'Evaluating agents',
        s: 'Measure whether an agent works, and how it got there.',
        md: `
## You cannot improve what you do not measure
Trying a few prompts by hand is not enough, because agent behaviour varies from run to run. An **evaluation** (eval) runs the agent on a fixed set of cases and scores the results, so you can see whether a change helped or broke something.

## Two things to check
- **Outcome**: did the final result meet the goal? For example, does the answer contain the right value, or is the record in the database?
- **Trajectory**: did the agent take acceptable steps? For example, did it call the search tool before answering, and never call a forbidden tool?

An agent can reach a correct answer by a risky path, so check both.

## Building a regression set
1. Collect real cases, including past failures.
2. Write the expected result or a grading rule for each.
3. Add edge cases and a few adversarial ones.
4. Run the set on every change, and keep the results.

Graders can be exact checks, code, a person, or a model used as a judge. A model judge is itself imperfect, so spot-check it against human judgement. Because outputs vary, run important cases several times and look at how often they pass.

\`\`\`python
cases = [
    {"input": "Weather in Paris?", "expect": "12"},
    {"input": "Weather in Oslo?", "expect": "3"},
]

def agent(q):
    return {"Weather in Paris?": "Paris is 12 C", "Weather in Oslo?": "Oslo is 4 C"}[q]

def run_evals(agent, cases):
    results = [(c["input"], c["expect"] in agent(c["input"])) for c in cases]
    return sum(ok for _, ok in results) / len(results), [q for q, ok in results if not ok]

print(run_evals(agent, cases))

def check_trajectory(tool_names, required, forbidden):
    missing = [t for t in required if t not in tool_names]
    bad = [t for t in tool_names if t in forbidden]
    return {"missing": missing, "forbidden_used": bad}

print(check_trajectory(["search_docs", "send_email"], ["search_docs"], ["send_email"]))
\`\`\`
Output:
\`\`\`text
(0.5, ['Weather in Oslo?'])
{'missing': [], 'forbidden_used': ['send_email']}
\`\`\`
The pass rate is 0.5 and the failing case is named, so you know where to look. The second check catches a forbidden tool call even if the answer were right.

## Common traps
- Testing only the happy path.
- Grading only the final text.
- Changing the prompt and the test set at the same time, so you cannot compare runs.
`,
        q: [
          mc('Why check the trajectory as well as the outcome?', 'An agent can reach a correct answer by an unsafe or wasteful path', 'Both matter.', [
            ['Trajectories are always identical', 'They vary.'],
            ['Outcomes are never useful', 'Outcomes matter too.'],
            ['It replaces unit tests', 'It adds to tests.'],
          ]),
          mc('What belongs in a regression set?', 'Real cases including past failures and edge cases', 'Run it on every change.', [
            ['Only easy examples', 'Hard cases reveal problems.'],
            ['Nothing, to keep it simple', 'Without cases you cannot measure.'],
            ['Only the cases that already pass', 'Include failures.'],
          ]),
        ],
      }],
    },
    8: {
      summary: 'Tracing, budgets, retries and idempotent actions.',
      sessions: [{
        t: 'Observability, cost and failure handling',
        s: 'See what the agent did, cap what it can spend and recover safely.',
        md: `
## Trace every run
A **trace** records each step: the model call, the tool name and arguments, the result, the time taken and the cost. Without it you cannot explain a bad run. The OpenAI Agents SDK, for example, includes built-in tracing, and other tools offer similar views. Log enough to debug, but **redact secrets and personal data** in traces.

## Budgets
Limit steps, time and money per run, and stop with a clear message when a limit is hit.

\`\`\`python
class Budget:
    def __init__(self, max_steps, max_usd):
        self.steps, self.usd = 0, 0.0
        self.max_steps, self.max_usd = max_steps, max_usd
    def charge(self, usd):
        self.steps += 1
        self.usd += usd
        if self.steps > self.max_steps:
            raise RuntimeError("step budget exceeded")
        if self.usd > self.max_usd:
            raise RuntimeError("cost budget exceeded")

b = Budget(max_steps=5, max_usd=0.10)
try:
    for _ in range(10):
        b.charge(0.03)
except RuntimeError as e:
    print(e, "after step", b.steps)
\`\`\`
Output:
\`\`\`text
cost budget exceeded after step 4
\`\`\`

## Retries
Network calls fail. Retry **transient** errors a few times with a growing delay, and do not retry errors that will fail again, such as invalid arguments.

\`\`\`python
import time

def with_retries(fn, attempts=3, base_delay=0.0):
    for i in range(attempts):
        try:
            return fn()
        except ConnectionError:
            if i == attempts - 1:
                raise
            time.sleep(base_delay * 2 ** i)

calls = {"n": 0}
def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ConnectionError("timeout")
    return "ok"

print(with_retries(flaky), calls["n"])
\`\`\`
Output:
\`\`\`text
ok 3
\`\`\`
(The sample uses a delay of zero so it runs instantly. In production use a real delay and add random jitter.)

## Idempotent actions
A retry can repeat an action. If the action is "charge the card" or "send the email", a repeat does harm. Make such actions **idempotent**: attach a unique **idempotency key** so the receiving system performs the action once, however many times it is asked. Ask a person first for actions that cannot be undone.

## Common traps
- Retrying a non-idempotent action.
- No trace, so failures cannot be explained.
- Logging secrets in traces.
`,
        q: [
          mc('What should an agent trace record?', 'Each step: model call, tool, arguments, result, time and cost', 'It lets you explain a run.', [
            ['Only the final answer', 'You cannot debug from that.'],
            ['Passwords in plain text', 'Redact secrets.'],
            ['Nothing', 'Then failures are hard to explain.'],
          ]),
          mc('Why make "send the email" idempotent?', 'A retry could otherwise send it twice', 'An idempotency key makes repeats safe.', [
            ['To make email faster', 'The aim is safety.'],
            ['Because email is free', 'Cost is not the point.'],
            ['To avoid tracing', 'Tracing is still needed.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 4 assessment · Evaluation and Reliability',
    tasks: [
      mc('What is an outcome check?', 'Checking whether the final result meets the goal', 'A trajectory check looks at the steps.', [
        ['Checking only the tool order', 'That is a trajectory check.'],
        ['Reading the model’s weights', 'That is not an outcome check.'],
        ['Counting tokens', 'That measures cost.'],
      ]),
      mc('Why run important cases several times?', 'Agent output varies between runs', 'The pass rate is more informative than one run.', [
        ['The first run is always wrong', 'It is not always wrong.'],
        ['Models are deterministic', 'They can vary.'],
        ['It is required by law', 'That is not the reason.'],
      ]),
      mc('Which error should you usually retry?', 'A transient network timeout', 'Invalid arguments will fail again.', [
        ['An invalid argument error', 'It will fail again.'],
        ['A permission denied error', 'It is unlikely to change.'],
        ['A syntax error in your code', 'Retrying does not fix it.'],
      ]),
      mc('What does an idempotency key do?', 'Lets the receiver perform an action once even if asked repeatedly', 'This makes retries safe.', [
        ['Encrypts the action', 'It is not encryption.'],
        ['Speeds up the model', 'It does not affect speed.'],
        ['Deletes duplicates in the trace', 'It protects the action itself.'],
      ]),
      tf('Grading only the final answer is enough for agents.', false, 'This is not correct as stated.', 'Also check the steps taken, especially tools used.'),
      tf('Traces should have secrets and personal data redacted.', true, 'Logs can leak sensitive data.', 'Redact sensitive data.'),
      wtask({
        prompt: 'In about 60–90 words, describe three controls that stop an agent from running up cost or repeating a harmful action.',
        scenario: 'An agent that issues refunds sometimes retries after a timeout.',
        starter: 'To control cost and repeated actions I would ',
        minWords: 55,
        checklist: ['Mentions a budget or limit', 'Mentions safe retries', 'Mentions idempotency or approval'],
        modelAnswer: 'To control cost and repeated actions I would set a step and cost budget so a run stops with a clear message, retry only transient errors with a growing delay, and make the refund action idempotent with a unique key so a retry cannot pay twice. For large refunds I would also require human approval, and I would trace each run so any problem can be explained.',
        groups: [
          ['budget', 'Budget or limit', ['budget', 'limit', 'cap', 'max'], 25, 'You mentioned a budget or limit.', 'Mention a step or cost budget.'],
          ['retry', 'Safe retries', ['retry', 'retries', 'transient', 'backoff', 'delay'], 25, 'You mentioned safe retries.', 'Mention retrying only transient errors.'],
          ['idem', 'Idempotency or approval', ['idempot', 'key', 'approval', 'human', 'once'], 30, 'You mentioned idempotency or approval.', 'Mention idempotency keys or human approval.'],
        ],
      }),
    ],
  },
};
