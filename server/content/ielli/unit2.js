import { mc, tf } from '../builder.js';

export default {
  summary: 'Parts 1 and 2 use everyday situations. Practice form completion with names and numbers, then follow a talk and label a map.',
  modules: {
    3: {
      summary: 'Part 1: a social conversation.',
      sessions: [{
        t: 'Forms, names, numbers and corrections',
        s: 'The first part, usually a booking or enquiry.',
        md: `
## What Part 1 sounds like
Two speakers talk about an **everyday matter**, such as booking a class, joining a library or asking about accommodation. The task is often **form, note or table completion**.

## Practice script A (read aloud once, two voices)
**Receptionist:** Good morning, Riverside Sports Centre. How can I help?
**Caller:** Hi, I’d like to join the swimming club. Can I register now?
**Receptionist:** Certainly. Could I have your surname?
**Caller:** It’s Okafor. That’s O-K-A-F-O-R.
**Receptionist:** And your first name?
**Caller:** Daniel. Daniel Okafor.
**Receptionist:** Thanks. And your phone number?
**Caller:** It’s 07 7 3 9 oh 4 1 5 2 8… sorry, I mean 4 1 5 3 8.
**Receptionist:** So, 07739 04153 8, that’s 07739 041538. Right. The beginners’ class is on Tuesdays at 6:45 p.m.
**Caller:** Oh, I thought it was at 7.
**Receptionist:** It used to be, but it moved last month. It lasts for an hour, and the fee is £42 a month.
**Caller:** That’s fine. Do I need to bring anything?
**Receptionist:** Just a towel and a swimming cap. You can buy a cap at reception.

### Questions (write ONE WORD AND/OR A NUMBER)
- Surname: **Okafor**
- Class day: **Tuesday**
- Class time: **6:45** p.m.
- Monthly fee: **£42**
- Must bring: towel and **cap**
- Phone: **07739 041538** (note the correction)

## Strategy
- **Spelling:** the surname is spelled out. Write letter by letter.
- **Correction:** the caller says *sorry, I mean…*, so use the corrected digits.
- **Changed information:** *I thought it was at 7* → *it moved last month* → **6:45**.
- **Word limit:** write exactly what the form needs.

## Common Part 1 topics
Joining a club, booking a hotel or tickets, renting a flat, registering for a course, reporting a lost item, asking about travel.
`,
        q: [
          mc('In script A, what time is the beginners’ class?', '6:45 p.m.', 'The receptionist says it moved from seven to 6:45.', [
            ['7:00 p.m.', 'This was the old time.'],
            ['6:15 p.m.', 'This time is not mentioned.'],
            ['7:45 p.m.', 'This time is not mentioned.'],
          ]),
          mc('Why should you wait before writing a phone number in Part 1?', 'The speaker may correct it', 'Speakers often correct themselves.', [
            ['The number is always wrong', 'It is not always wrong.'],
            ['Numbers are not tested', 'Numbers are often tested.'],
            ['The recording repeats the number', 'It plays once.'],
          ]),
        ],
      }],
    },
    4: {
      summary: 'Part 2: a talk and maps.',
      sessions: [{
        t: 'One speaker, directions and labelling',
        s: 'A monologue on an everyday topic.',
        md: `
## What Part 2 sounds like
**One main speaker** gives information on an everyday topic, for example a tour guide, a facilities manager or a club leader. Question types often include **multiple choice**, **matching** and **plan/map labelling**.

## Practice script B (read aloud once)
> Welcome to the Lakeside Community Centre. I’ll give you a quick tour of the main facilities. As you come in through the front doors, you’ll see reception straight ahead. The café is on the left of reception, next to the noticeboard. If you go past the café and turn right, you’ll find the sports hall, which is at the end of the corridor. The art studio is directly opposite the sports hall, on the other side of the corridor. Our small library is upstairs, above reception. Finally, the toilets are to the right of reception, between the entrance and the stairs.

### Map labelling
Imagine a plan with places labelled **A–F**. Using the description:
- The **café** is **left of reception**.
- The **sports hall** is **at the end of the corridor past the café**.
- The **art studio** is **opposite the sports hall**.
- The **toilets** are **right of reception**, between the entrance and stairs.

## Direction language
| Language | Meaning |
| --- | --- |
| straight ahead | in front of you |
| on your left / right | beside you |
| next to / beside | adjacent |
| opposite | across from |
| between A and B | in the middle |
| at the end of | furthest point |
| above / upstairs | on a higher floor |
| past | beyond |

## Tips for maps
- **Study the map** in the preparation time: note the entrance, streets, compass direction and what is already labelled.
- **Follow the speaker’s route** with your finger.
- Listen for **turning words**: *turn left, go past, cross.*
- Do not move on too early: the speaker may correct the route.

## Multiple choice in Part 2
Options may be **paraphrased** and may include **distractors** the speaker mentions but rejects (*We thought about a pool, but there wasn’t enough space*).
`,
        q: [
          mc('In script B, where is the art studio?', 'Opposite the sports hall', 'The speaker says it is directly opposite the sports hall.', [
            ['Next to reception', 'The café is next to reception.'],
            ['Upstairs', 'The library is upstairs.'],
            ['Beside the toilets', 'The toilets are right of reception.'],
          ]),
          mc('In script B, where is the café?', 'On the left of reception', 'The speaker says the café is on the left of reception.', [
            ['On the right of reception', 'The toilets are on the right.'],
            ['At the end of the corridor', 'The sports hall is there.'],
            ['Above reception', 'The library is above reception.'],
          ]),
        ],
      }],
    },
  },
  assessment: {
    title: 'Unit 2 assessment · Parts 1 and 2',
    tasks: [
      mc('Use script A. How much is the monthly fee?', '£42', 'The receptionist says £42 a month.', [
        ['£24', 'This digit order is not mentioned.'],
        ['£14', 'This amount is not mentioned.'],
        ['£40', 'This amount is not mentioned.'],
      ]),
      mc('Use script A. What can you buy at reception?', 'A swimming cap', 'The receptionist says you can buy a cap at reception.', [
        ['A towel', 'You must bring a towel.'],
        ['A membership card', 'No card is mentioned.'],
        ['A locker', 'No locker is mentioned.'],
      ]),
      mc('Use script B. Where is the library?', 'Upstairs, above reception', 'The speaker says it is upstairs above reception.', [
        ['Opposite the café', 'This is not stated.'],
        ['At the end of the corridor', 'The sports hall is there.'],
        ['Beside the toilets', 'This is not stated.'],
      ]),
      mc('Use script B. Where are the toilets?', 'To the right of reception', 'The speaker says they are to the right of reception.', [
        ['To the left of reception', 'The café is to the left.'],
        ['Upstairs', 'The library is upstairs.'],
        ['Opposite the sports hall', 'The art studio is there.'],
      ]),
      mc('A speaker spells a surname as “M-U-R-P-H-Y.” Which written answer is correct?', 'Murphy', 'The letters spell Murphy.', [
        ['Murfy', 'This does not match the letters.'],
        ['Muphy', 'The letter R is missing.'],
        ['Mourphy', 'The letter O is added.'],
      ]),
      mc('In map labelling, what is a good strategy during the preparation time?', 'Study the map to find the entrance and labelled places', 'This helps you follow the route.', [
        ['Ignore the map until the speaker finishes', 'You need to prepare.'],
        ['Write full sentences about the map', 'You only need answer words.'],
        ['Guess at all labels', 'Prepare to follow the description.'],
      ]),
      tf('In Part 1 forms, you should write every word the speaker says.', false, 'You should write only the answer words, so the statement is false.', 'Write only what the form needs. The statement is false.'),
    ],
  },
};
