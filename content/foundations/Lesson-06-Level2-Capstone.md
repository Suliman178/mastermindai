# MastermindAI — AI University Foundations
## Level 2: Assembler — Lesson 6
### "Level 2 Capstone — A Real Multi-Part Build"

---

## 🎯 Goal

By the end of this lesson you'll have decomposed a goal, built and tested each piece alone, and tested the handoffs between them — all on one real build, start to finish. The core idea: Lesson 4 and Lesson 5 taught two halves of the same job, deliberately separated so each would be clear. A real build doesn't separate them. This is where they run together, on something new.

---

## 📖 Lesson Text

**A new scenario this time, on purpose — not the book tracker again. If the skill only works on an example you've already seen three times, it isn't actually a skill yet.**

---

**The goal: "I want a simple tool where people in my study group can each say which days they're free this week, and then everyone can see which days actually work for the whole group."**

One paragraph. The exact shape Level 2's real graduation test starts from.

---

**Decompose it**

Hold: each person's name, each person's list of free days.
Do: submitting your own availability, viewing the combined overlap.
Show: a form to submit, a view of everyone's combined result.

Three candidate pieces: submit availability, see everyone's individual submissions, see the combined overlap — the days that actually work for the whole group.

Check each against the real test from Lesson 4. Piece one and two are straightforward — each can clearly be checked alone. Piece three is the interesting one: it conceptually depends on data from piece one, but it can still be tested alone, the same way "see the list" could be tested with made-up sample books before "add a book" existed. Feed piece three some fake sample availability for a few made-up people and check whether the overlap calculation itself is correct. That's a real, independent test, even though the piece's eventual real data will come from somewhere else.

---

**Build and test each piece alone**

Piece one: does submitting availability actually save it correctly. Tested alone, it does.

Piece two: using sample data, does it correctly display everyone's individual submissions. Tested alone, it does.

Piece three: using sample data for a few made-up people, does the overlap calculation correctly find the days that work for all of them. Tested alone, it does.

Three pieces. Three passing tests. Nothing connected yet.

---

**Now test the handoff — and here's where it breaks**

Connect them for real. Have two or three actual people submit their availability through piece one. Check piece three's combined view.

It shows almost no overlap — far less than there obviously should be, given what was actually submitted.

Here's why: piece one saved each person's free days as full names — "Monday," "Tuesday." Piece three's overlap calculation was built and tested using sample data that used short forms — "Mon," "Tue." Each piece passed its own test cleanly. Piece one correctly saved whatever format it saves. Piece three correctly calculated overlap given its own sample data. But "Monday" and "Mon," written as plain text, never match each other — so once real data from piece one actually reached piece three, the overlap calculation found almost nothing, not because the math was wrong, but because the two pieces were never actually speaking the same format.

Neither individual test could have caught this. Each one used its own self-contained sample data, which never touched the real connection where piece one's actual output meets piece three's actual expected input. Only deliberately testing the handoff surfaced it.

---

**Name the one gap that matters**

Same discipline as Level 1's capstone, now applied here. The day-name mismatch is clearly the gap that matters most — it breaks the entire point of the tool. A smaller cosmetic issue elsewhere can wait. Fix this one, specifically, and recheck the handoff — not the whole build again.

---

## 🎙️ Audio Script

*"A new scenario this time, on purpose — not the book tracker again. If a skill only works on an example you've already seen three times, it isn't actually a skill yet.*

*The goal: a tool where a study group can each say which days they're free, and everyone can see which days work for the whole group. One paragraph — the exact shape Level 2's real test starts from.*

*Decompose it. Three pieces: submit availability, see everyone's individual submissions, see the combined overlap. The interesting one is the third — it conceptually depends on the first, but it can still be tested alone, using made-up sample data standing in for what piece one would eventually provide.*

*Build and test each piece alone. All three pass. Nothing connected yet.*

*Now test the handoff — and here's where it breaks. Real people submit through piece one. Piece three shows almost no overlap, when there obviously should be some. Piece one saved full day names. Piece three was tested using short forms. Each piece passed its own test. Monday and Mon, written as plain text, never match each other. Once real data actually flowed between them, the overlap calculation found almost nothing — not because the math was wrong, but because the two pieces were never speaking the same format. Neither individual test could have caught this. Only testing the handoff did.*

*Name the one gap that matters — the day-name mismatch, clearly. Fix that specifically, recheck the handoff, not the whole build again."*

---

## 🖥️ Visual Guide

**Screen 1:** The one-paragraph goal, shown exactly as written — the real graduation test's actual starting shape.

**Screen 2:** Three pieces decomposed from Hold/Do/Show, with piece three's "testable alone using sample data" reasoning shown explicitly.

**Screen 3:** All three pieces tested alone, all passing — shown with checkmarks, nothing connected.

**Screen 4:** The handoff test — real submissions through piece one, piece three's broken combined view.

**Screen 5:** The actual cause revealed — "Monday" vs. "Mon," side by side, showing why they never matched.

**Screen 6:** The fix applied specifically to the mismatch, then the handoff retested and passing.

**Screen 7:** *"Each piece passed its own test."* Pause. *"The connection between them never got tested until now."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Pick your own real goal.** Something needing three to five connected pieces — extend your Lesson 4 or 5 work, or start a fresh one-paragraph goal of your own.

**Part 2 — Decompose it fully.** Hold, Do, Show. Check each candidate piece against the independent-testability test from Lesson 4.

**Part 3 — Build and test each piece alone.** Confirm each one passes on its own before connecting anything.

**Part 4 — Test the handoffs specifically.** Pass real data between pieces, not just sample data. Look specifically for mismatches — format, naming, anything that could make two individually-correct pieces fail to actually connect.

**Part 5 — The Decision Moment:** Write, in your own words, the specific gap you found at a handoff — one that neither individual piece's test would have caught alone. If you genuinely found nothing, that's worth being honest about too: did you actually test a real connection, or only confirm each piece still worked alone a second time? That sentence — the specific handoff gap, precisely named — is the additional evidence Level 2's real graduation test asks for, beyond what Level 1 already covered.

---

**What this capstone is, and isn't.** The same honest line as every level so far: completing this well means genuine readiness for Level 2's actual graduation test. It isn't the test itself. That still happens separately, live, with a reviewer.

---

## ✅ Quiz

**Question 1:** Why does this capstone use a new scenario — study group scheduling — rather than continuing the book tracker example from Lessons 4 and 5?

- A) Because the book tracker example was found to contain an error that needed to be corrected
- B) To demonstrate that the skill genuinely transfers to an unfamiliar scenario, not that the learner has simply memorized one specific worked case from repeated exposure to the same example ✅
- C) Because study group scheduling is inherently more difficult than tracking books, making it a better final test
- D) Because building tools generally cannot handle goals related to tracking books

**Question 2:** Why can piece three — the combined overlap view — be tested alone even though it conceptually depends on data from piece one?

- A) It can't actually be tested alone; this is a limitation the lesson works around rather than solves
- B) It can be tested using made-up sample data standing in for what piece one would eventually provide — the same independent-testability nuance from Lesson 4, where a piece depending conceptually on another doesn't prevent testing it with fake input data ✅
- C) Piece three doesn't actually depend on piece one at all in this example
- D) It can only be tested alone after piece one has already been fully built and connected

**Question 3:** What specifically caused the day-name mismatch bug in the worked example?

- A) The building tool used had a bug unrelated to how the pieces were designed
- B) Piece one saved availability using full day names while piece three's tested sample data used abbreviated forms — each piece was correct given its own individual test, but the formats didn't actually match once real data flowed between them ✅
- C) Piece three was never actually tested at all before being connected to piece one
- D) Too many people submitted their availability at the same time, overwhelming the system

**Question 4:** Why didn't testing each piece alone catch the day-name mismatch?

- A) The individual tests were performed incorrectly and should have caught it
- B) Each individual test used its own self-contained sample data, which never actually exercised the real connection where piece one's true output format meets piece three's true expected input format — that connection only gets tested by deliberately testing the handoff itself ✅
- C) Day-name mismatches are a category of bug that no testing process can ever detect
- D) The mismatch only existed in the final connected version, not in either individual piece's actual code

**Question 5:** What does this capstone's "name the one gap that matters" step specifically ask for, building on Level 1's capstone?

- A) A list of every minor issue found anywhere in the build, no matter how small
- B) The specific gap found at a handoff that neither individual piece's test would have caught alone — practicing the precise additional evidence Level 2's graduation test requires, beyond the single-result evaluation Level 1 already covered ✅
- C) A general impression of whether the overall build feels complete
- D) A ranking of all three pieces from best-built to worst-built

**Question 6:** Why doesn't completing this capstone well mean a learner has passed Level 2's actual graduation test?

- A) Because the capstone only tests two of the three required pieces
- B) Because the real graduation test requires live, human-reviewed verification per the Mastery Testing System — the same distinction made explicit at the end of every level's capstone in this course so far; genuine readiness isn't the same as the verified gate itself ✅
- C) Because Level 2's graduation test can only be attempted by learners who have also completed Level 3
- D) Because this capstone is deliberately designed to be much easier than the actual test

**Question 7:** What is the core mindset this capstone teaches?

- A) Decomposition and handoff testing are sequential phases that, once each is individually mastered, never need to be applied together again
- B) Decomposition and handoff testing aren't two separate skills used at different times — a real multi-part build requires both together, on the same build, the same way Level 1's capstone required specification and evaluation together rather than as separate exercises ✅
- C) Once a goal has been correctly decomposed into pieces, building and connecting them rarely produces any real problems
- D) Testing the handoff is only necessary when a build involves more than three pieces

---

## 🔑 Key Takeaways

- A new scenario, not a repeated one, is what actually proves a skill transfers rather than having been memorized
- A piece can be testable alone using sample data even when it conceptually depends on another piece — this nuance from Lesson 4 carries forward directly
- Each piece can pass its own individual test cleanly while a format or naming mismatch at the handoff still breaks the connection between them entirely
- Individual tests use self-contained sample data that never touches the real connection — only deliberately testing the handoff surfaces that category of problem
- Name the one gap that matters most at the handoff specifically — the precise additional evidence Level 2's real test requires beyond Level 1's single-result evaluation
- Completing this capstone well means genuine readiness for the real graduation test. It is not the same as having already passed it — that still happens separately, live, with a reviewer

---

## ➡️ Next Lesson

**Level 3 begins: The Debugger**

*"Level 2 built the skill of seeing structure and testing it piece by piece. Level 3 is where you stop building only your own work and start diagnosing something already broken — finding real defects in a system you didn't build, without starting over."*
