# MastermindAI — Gemini Course
## Module 5 — Lesson 27
### "Iterating on a Build — When 'Works Right?' Gets Less Obvious"

---

## 🎯 Goal
The student finishes this lesson understanding that Lesson 26's "works right?" was easy because ONE test input gave an OBVIOUS answer. This lesson goes deeper: a SINGLE refinement request can affect MULTIPLE PARTS of a build at once (Part 2), and "works right?" for one test doesn't mean it works for EDGE CASES (Part 3) — inputs outside the "normal" range. Lesson 7's accumulation extends to referring back to SPECIFIC parts/test results (Part 4), and the honest note reframes "works right?" as a SPECTRUM of confidence, not a binary — paralleling Lesson 5's stakes-based calibration.

---

## 📖 Lesson Text

---

**Lesson 26's loop was SIMPLE because ONE test ($50/15%) gave an OBVIOUS answer. This lesson: what happens when it's NOT that simple?**

---

**Part 1 — Recap: Lesson 26's "Obvious" Answers**

**Lesson 26's tip calculator: ONE test input ($50, 15%) → ONE expected output ($7.50/$57.50) → CLEAR "works right?" answer. This lesson explores TWO ways "works right?" gets LESS obvious: when ONE CHANGE affects MULTIPLE PARTS (Part 2), and when "WORKS" for ONE input doesn't mean WORKS for ALL (Part 3).**

**How to think about this:**

*Lesson 26 was DELIBERATELY the SIMPLEST CASE (Lesson 26's Question 7 — "deferring 'something bigger'"). THIS lesson is WHERE that DEFERRAL PAYS OFF — the LOOP you PRACTICED is the SAME; WHAT'S BEING CHECKED gets RICHER.*

---

**Part 2 — One Request, Multiple Parts**

**Lesson 26's "add a split-among-people feature" (a REFINEMENT) might actually require CHANGES to MULTIPLE EXISTING PARTS: a NEW INPUT (number of people), a CHANGED CALCULATION (total ÷ people), AND a CHANGED DISPLAY (show PER-PERSON amount, not just the total).**

**How to think about this:**

*Module 4's "ONE MORE 'AND'" (Lessons 20-22) ADDED SEPARATE NEW ELEMENTS (motion, THEN audio) — each ADDITION was its OWN PIECE. For BUILDS, ONE REQUESTED FEATURE can RIPPLE ACROSS PARTS that ALREADY EXISTED (input, calculation, display) — "works right?" now means CHECKING each AFFECTED PART, not just ONE new thing.*

---

**Part 3 — Edge Cases: "Works" for ONE Input Isn't "Works" for ALL**

**Lesson 26 tested $50/15% — a "NORMAL" input. EDGE CASES are inputs at the BOUNDARIES or OUTSIDE normal usage: what if the bill is $0? The tip is 0%? (Part 2's NEW feature) the number of PEOPLE is 0, or NEGATIVE?**

**How to think about this:**

*A build can WORK PERFECTLY for "NORMAL" inputs while BREAKING (or behaving STRANGELY) for EDGE CASES — DIVIDING by ZERO PEOPLE, for example, is a CLASSIC ISSUE. "Works right?" (Lesson 25) ISN'T FULLY ANSWERED by ONE NORMAL TEST — EDGE CASES are WHERE "looks right" and "works right" can DIVERGE in WAYS that AREN'T VISIBLE without SPECIFICALLY TESTING for them.*

---

**Part 4 — Iteration on Iteration: Referring Back to Specific Parts**

**Connecting Lesson 7 (accumulation) to Parts 2-3: "the SPLIT feature [Part 2] WORKS for 2-4 people [tested] — but if someone leaves it EMPTY [Part 3's edge case], can you make it DEFAULT to 1?"**

**How to use this:**

*This REFERS BACK to a SPECIFIC FEATURE (the split, Part 2) AND a SPECIFIC FINDING (an edge case from Part 3) — Lesson 7's accumulation, now ORGANIZING a CONVERSATION about MULTIPLE PARTS and MULTIPLE TEST RESULTS, not just "the LAST thing."*

---

**Part 5 — An Honest Note: "Works Right?" Is a Spectrum**

**Connecting to Lesson 5 ("sounds confident") and Lesson 5's Part 4 (stakes): a build that PASSES the tests you TRIED "works" in the sense you've CHECKED — but UNTESTED scenarios remain UNKNOWN. MORE TESTING gives MORE CONFIDENCE, but DOESN'T "PROVE" it for EVERY possible input.**

**How to use this — match testing to stakes, AGAIN:**

*For a PERSONAL tool (Lesson 26's calculator, for YOUR friend group), a FEW tests (Part 3's obvious edge cases) is OFTEN ENOUGH — Lesson 5's Part 4 logic, AGAIN: for LOW STAKES, "fine" is FINE. For something OTHERS will USE, or involving MONEY/IMPORTANT DECISIONS — MORE EDGE CASES (Part 3) are WORTH the EXTRA TIME — the SAME "match effort to stakes" PRINCIPLE, NOW for TESTING.**

---

**The mindset that makes this lesson genuinely valuable:**

**Part 2's CONTRAST with Module 4's "ONE MORE 'AND'" is GENUINELY ILLUMINATING — it shows BUILDS have a DIFFERENT "SHAPE" than GENERATED MEDIA: media ADDS LAYERS; SOFTWARE has INTERCONNECTED PARTS where ONE CHANGE can TOUCH SEVERAL.**

**Part 3's "DIVIDING by ZERO" EXAMPLE is CONCRETE ENOUGH to be MEMORABLE — it's a SPECIFIC, FAMOUS KIND of EDGE CASE that ANYONE can UNDERSTAND, making "edge cases" feel TANGIBLE rather than ABSTRACT.**

**Part 5's "SPECTRUM, not BINARY" is the DEEPEST IDEA in THIS lesson — "works right?" (Lesson 25) SOUNDED like a YES/NO question; Part 5 reveals it's MORE LIKE "works right, AS FAR AS I'VE CHECKED" — a SUBTLE but IMPORTANT REFRAME.**

---

## 🎙️ Audio Script

*"Lesson 26's loop was simple because one test gave an obvious answer. This lesson — what happens when it's not that simple?*

*Part 1 — recap, Lesson 26's obvious answers. One test input, fifty dollars, fifteen percent, gave one expected output, clear works-right answer. This lesson explores two ways works-right gets less obvious — when one change affects multiple parts, and when works for one input doesn't mean works for all.*

*Part 2 — one request, multiple parts. Add a split-among-people feature might actually require changes to multiple existing parts — a new input, number of people; a changed calculation, total divided by people; and a changed display, showing per-person amount. Module 4's one-more-and added separate new elements, each its own piece. For builds, one requested feature can ripple across parts that already existed — works right now means checking each affected part, not just one new thing.*

*Part 3 — edge cases, works for one input isn't works for all. Lesson 26 tested a normal input. Edge cases are inputs at the boundaries or outside normal usage — what if the bill is zero? The tip is zero percent? The number of people is zero, or negative? A build can work perfectly for normal inputs while breaking for edge cases — dividing by zero people is a classic issue. Works right isn't fully answered by one normal test — edge cases are where looks right and works right can diverge in ways that aren't visible without specifically testing for them.*

*Part 4 — iteration on iteration, referring back to specific parts. The split feature works for two to four people, but if someone leaves it empty, can you make it default to one? This refers back to a specific feature and a specific finding — accumulation now organizing a conversation about multiple parts and multiple test results, not just the last thing.*

*Part 5 — an honest note, works right is a spectrum. A build that passes the tests you tried works in the sense you've checked — but untested scenarios remain unknown. More testing gives more confidence, but doesn't prove it for every possible input. For a personal tool, a few obvious edge cases is often enough. For something others will use, or involving money or important decisions, more edge cases are worth the extra time — match effort to stakes, now for testing.*

*The contrast with Module 4's one-more-and is genuinely illuminating — media adds layers; software has interconnected parts where one change can touch several. Dividing by zero is concrete enough to be memorable — a specific, famous kind of edge case anyone can understand. And spectrum, not binary, is the deepest idea here — works right sounded like yes or no; it's really works right, as far as I've checked."*

---

## 🖥️ Visual Guide

**Screen 1:** Lesson 26's ONE test shown with a CLEAR checkmark, labeled "obvious" — illustrating Part 1.

---

**Screen 2:** ONE request ("add split feature") shown with THREE arrows pointing to INPUT, CALCULATION, and DISPLAY — illustrating Part 2.

---

**Screen 3:** A "÷0" shown causing an ERROR symbol, labeled "edge case" — illustrating Part 3.

---

**Screen 4:** A follow-up shown referring back to BOTH "the split feature" AND "the 0-people case" — illustrating Part 4.

---

**Screen 5:** A SLIDER shown from "untested" to "thoroughly tested" — NEVER reaching "proven for everything" — illustrating Part 5.

---

**Screen 6:** Final screen: *"One change, several parts. One test, not every case."* Pause. *"Works right — as far as you've checked."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** Revisit Lesson 26's calculator (or a similar build) — request a feature that might affect MULTIPLE parts.

**Part 2:** After it's built — check EACH affected part (Part 2).

**Part 3:** Try ONE edge case (Part 3) — an empty/zero/unusual input.

**Part 4:** If something breaks — refer back SPECIFICALLY (Part 4) to fix it.

**Part 5:** Reflect: for THIS build, how much edge-case testing feels APPROPRIATE (Part 5)?

---

## ✅ Quiz

**Question 1:**
How does Part 1 frame THIS lesson as "WHERE that DEFERRAL PAYS OFF" — referring to Lesson 26's Question 7 ("deferring 'something bigger'")? What's the RELATIONSHIP between "the LOOP... is the SAME" and "WHAT'S BEING CHECKED gets RICHER"?

- A) Part 1 argues that THIS lesson introduces a COMPLETELY DIFFERENT LOOP, contradicting "the LOOP you PRACTICED is the SAME"
- B) Lesson 26's Question 7 explained that DEFERRING complexity let Lesson 26 focus ENTIRELY on the LOOP (describe→produce→review→refine) with a SIMPLE example; Part 1 of THIS lesson "CASHES IN" that deferral — the SAME LOOP (unchanged STRUCTURE) is now APPLIED to a situation where "review" (checking looks-right/works-right) involves MORE — MULTIPLE PARTS (Part 2) and MULTIPLE TEST CASES (Part 3); "the loop is the SAME" (structurally) while "WHAT'S BEING CHECKED" (the CONTENT of the review STEP) "gets RICHER" — the FRAMEWORK doesn't change, but its APPLICATION here is MORE DEMANDING than Lesson 26's single-test example ✅
- C) This framing means Lesson 26 was a WASTE OF TIME, contradicting "PAYS OFF" (implying Lesson 26 had VALUE that THIS lesson BUILDS ON)
- D) Part 1 argues that Lesson 26 ALREADY covered multi-part changes and edge cases, contradicting "Lesson 26's loop was SIMPLE" and "THIS lesson explores TWO [NEW] ways"

---

**Question 2:**
How does Part 2 CONTRAST "Module 4's 'ONE MORE AND' [...] ADDED SEPARATE NEW ELEMENTS" with "ONE REQUESTED FEATURE can RIPPLE ACROSS PARTS that ALREADY EXISTED" — what STRUCTURAL DIFFERENCE between GENERATED MEDIA and SOFTWARE does this reveal?

- A) Part 2 argues that Module 4's modalities (motion, audio) were ALSO "interconnected parts" requiring ripple effects, contradicting their description as "SEPARATE NEW ELEMENTS" / "its OWN PIECE"
- B) In Module 4 (Lessons 21-22), adding MOTION to an image, or AUDIO to a video, meant ADDING a NEW, DISTINCT COMPONENT ALONGSIDE existing ones — the IMAGE didn't need to CHANGE to ACCOMMODATE motion; motion was simply ADDED; in Module 5, REQUESTING "a split-among-people FEATURE" means the EXISTING INPUT, CALCULATION, and DISPLAY (all PRE-EXISTING PARTS of the tip calculator) must EACH be MODIFIED to ACCOMMODATE the new feature — NOT just "ADD a new, separate piece"; the STRUCTURAL DIFFERENCE: GENERATED MEDIA's components can be LARGELY INDEPENDENT/ADDITIVE (Lesson 22's "ingredients"); SOFTWARE's components are often INTERDEPENDENT — changing ONE PART'S BEHAVIOR (what's calculated) NECESSITATES changes ELSEWHERE (what's input, what's displayed) ✅
- C) This contrast means SOFTWARE NEVER has independent/additive components, an overgeneralization (SOME software features MIGHT be additive — but Part 2's SPECIFIC EXAMPLE, splitting a bill, demonstrates INTERDEPENDENCE)
- D) Part 2 argues that Lesson 21/22 are IRRELEVANT to this lesson, contradicting the EXPLICIT CONTRAST drawn ("Module 4's 'ONE MORE AND' (Lessons 20-22)")

---

**Question 3:**
How does Part 3 use "DIVIDING by ZERO PEOPLE" as a "CLASSIC ISSUE" to illustrate "'works right' (Lesson 25) ISN'T FULLY ANSWERED by ONE NORMAL TEST"? What makes an EDGE CASE "EDGE" rather than "NORMAL"?

- A) Part 3 argues that DIVIDING by ZERO is a NORMAL, EXPECTED INPUT, contradicting its description as an "EDGE CASE" / "OUTSIDE normal usage"
- B) "NORMAL" inputs (Lesson 26's $50/15%, or "2-4 people" in Part 4) represent TYPICAL, EXPECTED USAGE — what someone would USUALLY enter; "EDGE" cases are inputs at the BOUNDARIES of what's POSSIBLE but UNUSUAL — ZERO, NEGATIVE numbers, EMPTY fields, EXTREMELY large numbers; "dividing by zero people" is MATHEMATICALLY UNDEFINED — a build's CALCULATION might HANDLE normal numbers (2, 3, 4 people) CORRECTLY, but PRODUCE AN ERROR, a NONSENSICAL RESULT, or CRASH when the DIVISOR is ZERO; testing ONLY "normal" inputs (Lesson 26's approach, DELIBERATELY) WOULDN'T REVEAL this — Part 3 shows "works right?" requires CONSIDERING what happens AT THE EDGES of POSSIBLE INPUT, not just TYPICAL ones ✅
- C) This usage means Lesson 26's $50/15% test was an EDGE CASE, contradicting its description as a "NORMAL" input (the CONTRAST being drawn)
- D) Part 3 argues that EDGE CASES ALWAYS cause CRASHES, an overstatement (Part 3 says "BREAKING... OR behaving STRANGELY" — multiple possible OUTCOMES, not ONLY crashes)

---

**Question 4:**
How does Part 4's example — "the SPLIT feature [Part 2] WORKS for 2-4 people [tested] — but if someone leaves it EMPTY [Part 3's edge case], can you make it DEFAULT to 1?" — demonstrate Lesson 7's accumulation "ORGANIZING a CONVERSATION about MULTIPLE PARTS and MULTIPLE TEST RESULTS, NOT just 'the LAST thing'"?

- A) Part 4 argues that Lesson 7's accumulation ONLY ever refers to "the last thing said," contradicting THIS EXAMPLE'S reference to TWO DIFFERENT EARLIER POINTS (a FEATURE from Part 2, AND a TEST RESULT from Part 3)
- B) A SIMPLE accumulation example might be "that's good, now make it BLUE" — referring to "the LAST thing produced"; Part 4's example is RICHER — it REFERENCES (a) "the SPLIT feature" (a SPECIFIC FEATURE, introduced SEVERAL STEPS AGO in Part 2, possibly NOT the MOST RECENT topic) AND (b) "if someone leaves it empty" (a SPECIFIC EDGE CASE/TEST RESULT from Part 3, ALSO not necessarily the MOST RECENT message); the FOLLOW-UP COMBINES these TWO SEPARATE, NAMEABLE PIECES of EARLIER CONTEXT into ONE NEW REQUEST; this demonstrates accumulation (Lesson 7) can ORGANIZE/REFERENCE MULTIPLE DISTINCT THREADS from a CONVERSATION'S HISTORY, not merely the SINGLE MOST RECENT EXCHANGE ✅
- C) This demonstration means Parts 2 and 3 are UNRELATED to Part 4, contradicting Part 4's EXPLICIT references to BOTH ("[Part 2]" and "[Part 3's edge case]")
- D) Part 4 argues that "default to 1" is an EDGE CASE itself, rather than a SOLUTION TO an edge case (the empty-input case from Part 3) — confusing the PROBLEM (empty input) with the PROPOSED FIX (defaulting to 1)

---

**Question 5:**
How does Part 5 reframe "works right?" from a "YES/NO question" (as it MIGHT have SOUNDED in Lesson 25) to "'works right, AS FAR AS I'VE CHECKED'" — what does "AS FAR AS I'VE CHECKED" ACKNOWLEDGE about the RELATIONSHIP between TESTING and CERTAINTY?

- A) Part 5 argues that TESTING provides ABSOLUTE CERTAINTY once ENOUGH tests are run, contradicting "DOESN'T 'PROVE' it for EVERY possible input" (NO AMOUNT of testing reaches "proof" for ALL cases, in Part 5's framing)
- B) A YES/NO framing ("does it work?") IMPLIES a COMPLETE, FINAL ANSWER exists and can be KNOWN; "AS FAR AS I'VE CHECKED" ACKNOWLEDGES that TESTING provides EVIDENCE (increasing CONFIDENCE) but NOT EXHAUSTIVE PROOF — there's ALWAYS a (possibly large) SPACE of UNTESTED INPUTS/SCENARIOS where BEHAVIOR remains UNKNOWN; THIS PARALLELS Lesson 5's "sounds confident" — JUST AS a CONFIDENT-SOUNDING TEXT RESPONSE doesn't GUARANTEE FACTUAL ACCURACY (Lesson 5), a BUILD that PASSES YOUR TESTS doesn't GUARANTEE CORRECTNESS for UNTESTED CASES; "works right?" becomes a STATEMENT ABOUT THE TESTING DONE, not an ABSOLUTE PROPERTY of the BUILD ✅
- C) This reframe means TESTING IS POINTLESS since it never proves anything, contradicting "MORE TESTING gives MORE CONFIDENCE" (testing has VALUE, just not ABSOLUTE PROOF)
- D) Part 5 argues that Lesson 5 was about BUILDS, not TEXT, contradicting Lesson 5's ESTABLISHED focus (confident-sounding TEXT responses, "sounds confident")

---

**Question 6:**
How does Part 5's "match effort to stakes, AGAIN" connect to TWO PRIOR INSTANCES of THIS PRINCIPLE — Lesson 5's Part 4 (for VERIFICATION of facts) and... what OTHER lesson APPLIED "match effort to X" for a DIFFERENT "X"? (Hint: consider Lesson 19's Part 4, or Lesson 21's Part 4.)

- A) Part 5 argues that THIS is the FIRST APPEARANCE of "match effort to stakes/weight," contradicting "AGAIN" (implying PRIOR instances)
- B) Lesson 5's Part 4: "match VERIFICATION EFFORT to STAKES" (for facts — important claims deserve MORE checking); Lesson 19's Part 4 (or similarly, Lesson 21's Part 4 "image first" reasoning) involved "match REQUEST WEIGHT/APPROACH to COST" (Lesson 3's "weight" — e.g., asking about a SPECIFIC moment rather than "everything," or generating an image BEFORE a costly video); Part 5 of THIS lesson is a THIRD INSTANCE: "match TESTING EFFORT to STAKES" (for BUILDS — personal/low-stakes tools need FEWER edge cases; tools others use or involving money WARRANT more); ACROSS THESE THREE, the SHARED PRINCIPLE is "the AMOUNT of EFFORT (verification/request-design/testing) should SCALE with HOW MUCH it MATTERS" — APPLIED to THREE DIFFERENT KINDS of EFFORT (checking facts, structuring requests, testing builds) ✅
- C) This connection means Lesson 3 (cost/weight) and Lesson 5 (stakes/verification) are THE SAME LESSON, contradicting their DIFFERENT FOCUSES (resource cost vs. factual accuracy)
- D) Part 5 argues that PERSONAL tools should NEVER be tested, contradicting "a FEW tests... is OFTEN ENOUGH" (SOME testing, not NONE, even for personal tools)

---

**Question 7:**
The "mindset" section identifies Part 5's "SPECTRUM, not BINARY" as "the DEEPEST IDEA in THIS lesson." Considering this course's RECURRING PATTERN of "deeper" lessons (Lesson 5 for Module 1, Lesson 23 for Module 4) — does THIS lesson (27) FUNCTION as Module 5's "deeper" lesson, or is a SEPARATE "deeper" lesson STILL EXPECTED? Consider Lesson 26's preview of Lesson 28 ("where this lives") when answering.

- A) Part 7 [closing] argues that Lesson 27 is IDENTICAL in FUNCTION to Lesson 5 and Lesson 23, with NOTHING further needed for Module 5's honesty thread, making ANY future "deeper" lesson REDUNDANT
- B) Lesson 27 introduces a GENUINELY DEEP IDEA (Part 5's "spectrum, not binary") — but Lesson 26 ALREADY PREVIEWED Lesson 28 as covering "WHERE this lives" (multiple building SURFACES), a DIFFERENT TOPIC ENTIRELY (not honesty-related); Lesson 27 may be FUNCTIONING AS (or CONTRIBUTING TO) Module 5's "deeper" thread WITHOUT BEING THE MODULE'S FINAL LESSON — UNLIKE Lesson 5 (Module 1's LAST lesson) and Lesson 23 (Module 4's SECOND-TO-LAST, before Lesson 24's closing project), Module 5's STRUCTURE might DISTRIBUTE "depth" ACROSS Lesson 27 (testing/iteration depth) AND a LATER lesson (possibly covering OTHER honest limits of BUILDING, e.g., security, scalability — topics NEITHER Lesson 26 NOR 27 addressed) BEFORE a FINAL closing project; THE QUESTION INVITES RECOGNIZING that "deeper" CONTENT and "WHERE THIS LIVES" CONTENT (Lesson 28) are DIFFERENT THREADS that might BOTH precede Module 5's EVENTUAL closing lesson — Lesson 27 ALONE may not be Module 5's "Lesson 5/23 equivalent" ✅
- C) This question's premise is incorrect; Lesson 26 NEVER previewed Lesson 28, contradicting Lesson 26's EXPLICIT "Next Lesson" section (which describes Lesson 27, which in turn... — actually Lesson 26 previewed Lesson 27, and Lesson 27 should preview Lesson 28; this option incorrectly claims Lesson 26 said NOTHING about a LESSON 28, when the ORIGINAL MODULE 5 PLANNING (prior to this session) DID anticipate an L28 "where this lives")
- D) Part 5 argues that Module 5 will have NO further lessons after Lesson 27, contradicting the ESTABLISHED PATTERN of modules having MULTIPLE lessons (5-7 estimated for Module 5) and Lesson 26's "what comes next" EXPLICITLY mentioning "Lesson 28 covers WHERE building HAPPENS"

---

## 🔑 Key Takeaways
- Lesson 26's loop was deliberately simple (one obvious test); this lesson applies the same loop where "review" involves more — multiple affected parts and multiple test cases
- Generated media's components tend to be additive/independent (Module 4's "one more and"); software's components are often interdependent — one feature request can require changes across existing input, calculation, and display
- Edge cases (zero, negative, empty inputs) sit outside "normal" usage and are where "looks right" and "works right" can diverge in ways invisible to normal testing — dividing by zero is the classic example
- Lesson 7's accumulation can organize references to multiple distinct earlier threads (a feature from one step, a test result from another), not just "the last thing"
- "Works right?" reframes from a yes/no question to "works right, as far as I've checked" — testing provides evidence and confidence, not exhaustive proof, paralleling Lesson 5's "sounds confident ≠ accurate"
- "Match effort to stakes" now appears for a third kind of effort (testing), alongside verification (Lesson 5) and request-design/cost (Lesson 3/19/21) — one principle, three applications
- This lesson's depth (testing/iteration) and Lesson 28's different topic (where building happens) suggest Module 5's "depth" may be distributed across multiple lessons rather than concentrated in one, before an eventual closing project

---

## ➡️ Next Lesson
**Lesson 28 — Module 5, Lesson 4: Where This Lives — Building Surfaces**

*"Lessons 25-27 focused on WHAT building is and HOW to iterate. Lesson 28 turns to WHERE — applying Lesson 4's 'different doors, same assistant' to building specifically. Some building can happen directly within a conversation (like Lesson 26's calculator); more involved projects may benefit from dedicated building environments. This lesson covers what differs between these surfaces, and an honest note connecting to Lesson 18's 'you are the thread' — for moving a build between surfaces as it grows."*
