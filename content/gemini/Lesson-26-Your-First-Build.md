# MastermindAI — Gemini Course
## Module 5 — Lesson 26
### "Your First Build — A Simple Tool, Start to Finish"

---

## 🎯 Goal
The student finishes this lesson having walked through ONE actual first build — a simple tip calculator — described using Lesson 25's template (what/who/how it looks), reviewed using Lesson 25's TWO questions (looks right? works right?) CONCRETELY, and refined through Lesson 11's "what's closer?" applied to software. This sets up Lesson 27 (iteration, deeper) and Lesson 28 (where this lives).

---

## 📖 Lesson Text

---

**Lesson 25 introduced the CONCEPT. This lesson is ONE ACTUAL BUILD — small enough to describe, see, TEST, and refine, all in ONE sitting.**

---

**Part 1 — Starting Simple: Why a Small Tool Is a Good First Build**

**For a FIRST build, something SMALL with CLEAR functionality is IDEAL — easy to DESCRIBE (Lesson 25's Part 3), and easy to TEST (Lesson 25's Part 5 — "works right?"). A TIP CALCULATOR — enter a bill amount and tip percentage, see the tip and total — fits THIS perfectly.**

**How to think about this:**

*A SIMPLE tool means BOTH of Lesson 25's QUESTIONS ("looks right?" / "works right?") have OBVIOUS, QUICK ANSWERS — you can SEE the interface AND immediately TEST a calculation (does 15% of $50 = $7.50?). COMPLEX builds make BOTH questions HARDER to answer QUICKLY — starting SIMPLE means LEARNING the LOOP (Part 5) ITSELF, before applying it to something BIGGER.*

---

**Part 2 — The Description: Applying Lesson 25's Template**

**"A simple TIP CALCULATOR [WHAT it does] — for splitting a restaurant bill with friends [WHO/context] — with a CLEAN, SIMPLE design, and a SLIDER to adjust the tip percentage [HOW it looks/SPECIFICITY]."**

**How this demonstrates Lesson 25's Part 3:**

*"Tip calculator" = WHAT. "Splitting a bill with friends" = WHO/context. "Clean, simple... slider" = HOW it looks (PLUS a SPECIFIC FEATURE — a slider — which is BOTH a FUNCTIONALITY detail AND a DESIGN choice). ONE description, THREE elements, BLENDED (Lesson 6's Part 4) — EXACTLY as Lesson 25 described.*

---

**Part 3 — Seeing the Result: The Two Questions, Concretely**

**Gemini PRODUCES a working calculator. NOW, Lesson 25's TWO QUESTIONS, CONCRETELY: LOOKS RIGHT? — does the interface MATCH "clean, simple," with a VISIBLE slider? WORKS RIGHT? — ENTER a bill amount (say, $50) and a tip percentage (say, 15%) — does it show $7.50 tip and $57.50 total?**

**How this demonstrates Lesson 25's Part 5:**

*THESE ARE GENUINELY TWO SEPARATE CHECKS — the interface could LOOK clean and simple (✓ looks right) while the MATH is OFF (✗ works right), or VICE VERSA (correct math, but a CLUTTERED interface). Lesson 25's Part 5, MADE TANGIBLE: you CHECK BOTH, SEPARATELY, with a SPECIFIC EXAMPLE (a $50 bill, 15% tip).*

---

**Part 4 — Iterating: "What's Closer?" for Builds**

**SUPPOSE the math is CORRECT, but the NUMBERS are SMALL/hard to read. FOLLOW-UP (REFINEMENT, Lesson 11): "Looks/works right — but can you make the NUMBERS BIGGER?" SUPPOSE you THEN want MORE: "can you ALSO add a way to SPLIT the total among multiple PEOPLE?" — STILL a REFINEMENT (the OVERALL APPROACH — a bill-splitting helper — is RIGHT; this ADDS a related FEATURE).**

**How this demonstrates Lesson 11, for software:**

*"Bigger numbers" is a VISUAL refinement (doesn't touch FUNCTIONALITY). "Add a split-among-people feature" is a FUNCTIONAL ADDITION — but STILL refinement (Lesson 11's Part 3: overall approach RIGHT, details/features ADJUSTED). A DIRECTION change would be MORE LIKE "actually, let's make this a FULL EXPENSE-TRACKING app instead" — a DIFFERENT SCOPE ENTIRELY.**

---

**Part 5 — An Honest Note: A Starting Point, and Learning the Loop**

**Connecting to Lesson 2's "starting point, not one-shot oracle": THIS tip calculator — even AFTER Part 4's refinements — is a STARTING POINT. The VALUE of a SIMPLE FIRST BUILD ISN'T the calculator ITSELF — it's having PRACTICED the LOOP (describe → produce → review [BOTH questions] → refine) on something SMALL ENOUGH to do QUICKLY.**

**How to use Claude/Gemini — what comes next:**

*Lesson 27 goes DEEPER on ITERATION for builds (what happens with MORE COMPLEX changes, or when "works right?" reveals something LESS OBVIOUS than a calculation). Lesson 28 covers WHERE building HAPPENS (multiple surfaces). THIS lesson's tip calculator was DELIBERATELY SIMPLE — the LOOP you PRACTICED HERE is the SAME loop for ANYTHING you'll build LATER.*

---

**The mindset that makes this lesson genuinely valuable:**

**Part 1's "BOTH QUESTIONS have OBVIOUS, QUICK ANSWERS" for a SIMPLE tool is GENUINELY GOOD PEDAGOGICAL DESIGN — Lesson 25's "two questions" idea could feel ABSTRACT; a TIP CALCULATOR makes BOTH questions ANSWERABLE in SECONDS.**

**Part 3's "GENUINELY TWO SEPARATE CHECKS" — with the EXPLICIT POSSIBILITY of EITHER combination (looks-right-but-broken, OR working-but-cluttered) — makes Lesson 25's DISTINCTION UNDENIABLE, not just ASSERTED.**

**Part 5's "VALUE... ISN'T the calculator ITSELF — it's having PRACTICED the LOOP" REFRAMES this ENTIRE LESSON — the OUTPUT (a tip calculator) is almost INCIDENTAL; the SKILL (the LOOP, on something SMALL) is the POINT, similar to Lesson 12 and Lesson 24's "ONE PROJECT, where [prior lessons] show up."**

---

## 🎙️ Audio Script

*"Lesson 25 introduced the concept. This lesson is one actual build — small enough to describe, see, test, and refine, all in one sitting.*

*Part 1 — starting simple, why a small tool is a good first build. For a first build, something small with clear functionality is ideal — easy to describe, easy to test. A tip calculator — enter a bill amount and tip percentage, see the tip and total — fits this perfectly. A simple tool means both questions, looks right and works right, have obvious, quick answers. Complex builds make both questions harder to answer quickly — starting simple means learning the loop itself, before applying it to something bigger.*

*Part 2 — the description, applying Lesson 25's template. A simple tip calculator — for splitting a restaurant bill with friends — with a clean, simple design, and a slider to adjust the tip percentage. Tip calculator is what. Splitting a bill with friends is who and context. Clean, simple, slider is how it looks, plus a specific feature that's both functionality and design. One description, three elements, blended — exactly as described.*

*Part 3 — seeing the result, the two questions, concretely. Gemini produces a working calculator. Looks right — does the interface match clean, simple, with a visible slider? Works right — enter a bill amount of fifty dollars and a tip percentage of fifteen — does it show seven fifty tip and fifty-seven fifty total? These are genuinely two separate checks — the interface could look clean while the math is off, or vice versa.*

*Part 4 — iterating, what's closer for builds. Suppose the math is correct, but the numbers are small. Follow-up, a refinement — looks and works right, but can you make the numbers bigger? Suppose you then want more — can you also add a way to split the total among multiple people? Still a refinement — the overall approach, a bill-splitting helper, is right; this adds a related feature. A direction change would be more like, actually, let's make this a full expense-tracking app instead — a different scope entirely.*

*Part 5 — an honest note, a starting point, and learning the loop. This tip calculator, even after refinements, is a starting point. The value of a simple first build isn't the calculator itself — it's having practiced the loop, describe, produce, review both questions, refine, on something small enough to do quickly. Lesson 27 goes deeper on iteration for builds. Lesson 28 covers where building happens. This lesson's tip calculator was deliberately simple — the loop you practiced here is the same loop for anything you'll build later.*

*Both questions having obvious, quick answers for a simple tool is genuinely good pedagogical design — a tip calculator makes both questions answerable in seconds. Genuinely two separate checks, with either combination possible, makes the distinction undeniable, not just asserted. And value isn't the calculator itself, it's having practiced the loop, reframes this entire lesson — the output is almost incidental; the skill is the point."*

---

## 🖥️ Visual Guide

**Screen 1:** A SIMPLE tool (tip calculator) shown next to a COMPLEX one (full expense app), with a CHECKMARK on the simple one — illustrating Part 1.

---

**Screen 2:** A description shown with THREE labeled parts — what (calculator), who (splitting with friends), how (clean, slider) — illustrating Part 2.

---

**Screen 3:** A calculator UI shown with $50/15% entered, producing $7.50/$57.50 — with TWO checkmarks (looks/works) — illustrating Part 3.

---

**Screen 4:** TWO refinement arrows shown — "bigger numbers" → "add split-among-people" — both labeled "refinement" — illustrating Part 4.

---

**Screen 5:** The tip calculator shown as a SMALL STEPPING STONE on a LARGER PATH — illustrating Part 5.

---

**Screen 6:** Final screen: *"Small enough to test in seconds."* Pause. *"The loop is the point — not the calculator."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** Pick a SIMPLE tool idea (calculator, converter, list) — something easy to TEST.

**Part 2:** Describe it using Part 2's template (what/who/how it looks).

**Part 3:** Once built — check BOTH questions: does it LOOK right? Does it WORK right (test with real numbers)?

**Part 4:** Try ONE refinement (visual OR functional).

**Part 5:** Reflect: which part of the LOOP (describe/produce/review/refine) felt most NATURAL? Which felt NEW?

---

## ✅ Quiz

**Question 1:**
How does Part 1 justify "a SMALL TOOL is IDEAL" for a FIRST BUILD — what's the RELATIONSHIP between "SIMPLE" and "BOTH QUESTIONS have OBVIOUS, QUICK ANSWERS"?

- A) Part 1 argues that COMPLEX tools have NO "looks right/works right" questions, contradicting "COMPLEX builds make BOTH questions HARDER to answer" (implying the questions STILL APPLY, just less easily)
- B) "Looks right?" requires LOOKING AT the interface; "works right?" requires TESTING functionality; for a SIMPLE tool (few visual elements, ONE clear calculation), BOTH can be ASSESSED ALMOST IMMEDIATELY — a GLANCE confirms the LOOK, ONE TEST INPUT confirms the MATH; for a COMPLEX tool (many features, many possible inputs/edge cases), CONFIRMING "looks right" requires CHECKING MORE ELEMENTS, and "works right" requires TESTING MORE SCENARIOS — the QUESTIONS DON'T DISAPPEAR for complex tools, but ANSWERING them THOROUGHLY takes LONGER; SIMPLICITY makes the SAME TWO QUESTIONS FAST to answer, which is WHY Part 1 recommends STARTING there ✅
- C) This justification means COMPLEX tools should NEVER be built, contradicting the FRAMING of simple-first as a LEARNING STRATEGY (implying complex builds come LATER)
- D) Part 1 argues that Lesson 25's two questions are IRRELEVANT to simple tools, contradicting their EXPLICIT APPLICATION ("BOTH of Lesson 25's QUESTIONS")

---

**Question 2:**
How does Part 2 describe "a SLIDER to adjust the tip percentage" as "BOTH a FUNCTIONALITY detail AND a DESIGN choice" — what TWO DIFFERENT ASPECTS of "slider" does this acknowledge?

- A) Part 2 argues that "slider" is PURELY a design element with NO functional aspect, contradicting "BOTH a FUNCTIONALITY detail AND a DESIGN choice"
- B) FUNCTIONALITY ASPECT: a slider is a MECHANISM for INPUT — it determines HOW the user PROVIDES the tip percentage (as opposed to, say, typing a number or selecting from preset buttons) — this affects WHAT THE TOOL CAN DO / how it's OPERATED; DESIGN ASPECT: a slider is also a VISUAL/INTERACTION ELEMENT — it has an APPEARANCE (how it LOOKS on screen) that contributes to "clean, simple" (Part 2's stated STYLE goal); Part 2 acknowledges that a SINGLE SPECIFIED ELEMENT ("slider") can SIMULTANEOUSLY inform BOTH "what it does" (Lesson 25's functionality) and "how it looks" (Lesson 25's style) — NOT ALL DESCRIPTION ELEMENTS fall NEATLY into ONLY ONE category ✅
- C) This description means "clean, simple" refers ONLY to the slider, contradicting its description as the OVERALL design goal (with the slider as ONE SPECIFIC element within it)
- D) Part 2 argues that Lesson 6's Part 4 ("blend naturally") is CONTRADICTED by having an element span TWO categories, when actually this SUPPORTS "blend naturally" (categories aren't rigid, separate boxes)

---

**Question 3:**
How does Part 3 use "the interface could LOOK clean and simple (✓ looks right) while the MATH is OFF (✗ works right), or VICE VERSA" to make Lesson 25's distinction "UNDENIABLE, not just ASSERTED"?

- A) Part 3 argues that "looks right" and "works right" ALWAYS have the SAME answer (both ✓ or both ✗), contradicting the EXPLICIT MISMATCHED EXAMPLES given (✓/✗ and the reverse)
- B) Lesson 25 ASSERTED these were "two SEPARATE questions" — a CLAIM that could remain ABSTRACT/THEORETICAL; Part 3 provides TWO CONCRETE SCENARIOS where the answers DIFFER: (a) clean interface + WRONG math, and (b) [implied by "vice versa"] correct math + cluttered interface; IF the two questions ALWAYS had the SAME ANSWER, one might wonder whether they're REALLY "separate" or just TWO NAMES for ONE THING; by SHOWING (via EXAMPLE) that the answers CAN DIFFER — that ONE can be ✓ while the OTHER is ✗ — Part 3 PROVES they're INDEPENDENT, MAKING THE DISTINCTION CONCRETE rather than a MERE DEFINITIONAL CLAIM ✅
- C) This usage means Lesson 25 never made this claim, contradicting "Lesson 25's Part 5" being EXPLICITLY referenced
- D) Part 3 argues that ONLY "looks right" can ever be checked for a tip calculator, contradicting the EXPLICIT testing of "works right" (entering $50/15% and checking the output)

---

**Question 4:**
How does Part 4 classify "add a way to SPLIT the total among multiple people" as REFINEMENT (not DIRECTION) — what's the DISTINGUISHING CRITERION, and how does Part 4's HYPOTHETICAL DIRECTION EXAMPLE ("full expense-tracking app") differ?

- A) Part 4 argues that ADDING ANY NEW FEATURE is ALWAYS a direction change, contradicting "split among multiple people... STILL a REFINEMENT"
- B) Lesson 11's criterion: REFINEMENT = overall approach RIGHT, adjust details/features; DIRECTION = overall approach itself WRONG, needs REPLACING; "split among multiple people" EXTENDS the EXISTING CONCEPT (a tool for figuring out BILL-RELATED amounts among a group) — it's a NATURAL EXTENSION of "splitting a restaurant bill with friends" (Part 2's ORIGINAL context); a "full expense-tracking app" would be a DIFFERENT KIND OF TOOL ENTIRELY (ongoing tracking over TIME, categories, budgets — NOT just a ONE-TIME bill-splitting calculation) — it would REPLACE the tip-calculator CONCEPT rather than EXTEND it; the CRITERION is whether the NEW REQUEST FITS WITHIN the ORIGINAL CONCEPT'S NATURAL SCOPE (refinement) or REQUIRES a DIFFERENT CONCEPT (direction) ✅
- C) This classification means "bigger numbers" and "split among people" are DIFFERENT TYPES (one refinement, one direction), contradicting "STILL a REFINEMENT" for BOTH (Part 4 explicitly groups them)
- D) Part 4 argues that Lesson 11 NEVER discussed direction changes, contradicting Lesson 11's EXPLICIT Part 3 ("Direction vs. Refinement")

---

**Question 5:**
How does Part 5 reframe "THIS tip calculator... is a STARTING POINT" by connecting to "Lesson 2's 'starting point, not one-shot oracle'" — what's the PARALLEL between Lesson 2's ORIGINAL context (a FIRST CONVERSATION) and THIS lesson's APPLICATION (a FIRST BUILD)?

- A) Part 5 argues that Lesson 2 was about BUILDS, not conversations, contradicting Lesson 2's actual focus ("Your First Conversation")
- B) Lesson 2 established that a FIRST RESPONSE in a conversation needn't be PERFECT — it's a STARTING POINT, with FOLLOW-UPS (Lesson 2's Part 4) as the MECHANISM for IMPROVEMENT; Part 5 of THIS lesson APPLIES the SAME LOGIC to a FIRST BUILD — the TIP CALCULATOR (even REFINED, Part 4) needn't be "FINAL" — it's a STARTING POINT, with FURTHER ITERATION (Lesson 27, ahead) as the CONTINUING MECHANISM; the PARALLEL: JUST AS Lesson 2 PREVENTED someone from feeling a CONVERSATION'S first response must be PERFECT, Part 5 PREVENTS someone from feeling a BUILD'S current state must be "DONE" — BOTH are POINTS ALONG AN ONGOING PROCESS, not FINAL DESTINATIONS ✅
- C) This reframing means the tip calculator is USELESS, contradicting its role as a CONCRETE, WORKING example throughout Parts 2-4
- D) Part 5 argues that Lesson 27 will REPLACE this calculator with a DIFFERENT EXAMPLE, an unsupported claim (Lesson 27 is described as going "DEEPER on iteration," not necessarily introducing a NEW example)

---

**Question 6:**
The "mindset" section states "the OUTPUT (a tip calculator) is almost INCIDENTAL; the SKILL (the LOOP, on something SMALL) is the POINT, similar to Lesson 12 and Lesson 24's 'ONE PROJECT, where [prior lessons] show up.'" Compare: in Lesson 12 and Lesson 24, was the PROJECT ITSELF (dinner planning; birthday video) ALSO "incidental" — or does THIS lesson's claim go FURTHER?

- A) Part 6 argues that Lesson 12's dinner and Lesson 24's birthday video were the MAIN POINT of those lessons, with NO skill-focus, contradicting THEIR OWN "mindset" sections (which emphasized DEMONSTRATING Lessons 6-11 / 19-23, respectively)
- B) In Lesson 12 and Lesson 24, the SCENARIOS (dinner planning, birthday video) served to DEMONSTRATE MULTIPLE PRIOR LESSONS' CONCEPTS WORKING TOGETHER — the scenarios were VEHICLES for showing INTEGRATION, but were THEMSELVES MEANINGFUL EXAMPLES (realistic tasks someone might ACTUALLY do); THIS lesson's claim may go FURTHER — Part 5 explicitly says the calculator's VALUE "ISN'T the calculator ITSELF," framing it as MORE PURELY INSTRUMENTAL (a VEHICLE for LEARNING THE LOOP) than Lesson 12/24's scenarios were framed (which, while ALSO instructional, weren't EXPLICITLY called "incidental" to their OWN VALUE as TASKS); the COMPARISON suggests a SPECTRUM — ALL THREE lessons use SCENARIOS/PROJECTS INSTRUMENTALLY, but THIS lesson is MOST EXPLICIT that the PARTICULAR OUTPUT doesn't MATTER beyond the LOOP it DEMONSTRATES ✅
- C) This comparison means Lesson 12 and Lesson 24 are IRRELEVANT to this lesson, contradicting the EXPLICIT "similar to" connection drawn
- D) Part 6 argues that TIP CALCULATORS are MORE USEFUL than DINNER PLANNING or BIRTHDAY VIDEOS, an evaluative claim about REAL-WORLD UTILITY not made or relevant to the PEDAGOGICAL POINT

---

**Question 7:**
This lesson's Part 1 says "starting SIMPLE means LEARNING the LOOP ITSELF, before applying it to something BIGGER" — and Part 5 previews Lesson 27 as going "DEEPER on iteration... for MORE COMPLEX changes." How does Part 1's "before... something BIGGER" CREATE AN EXPECTATION for Lesson 27 that THIS lesson DELIBERATELY DOES NOT FULFILL — and why might DEFERRING this be PEDAGOGICALLY SOUND?

- A) Part 7 [closing] argues that Lesson 26 ALREADY covers "something bigger," contradicting Part 1's EXPLICIT framing of the tip calculator as "SMALL" and "SIMPLE," with BIGGER things EXPLICITLY DEFERRED
- B) Part 1's "before something BIGGER" IMPLIES that BIGGER/MORE COMPLEX builds EXIST and will be ADDRESSED — but THIS lesson DELIBERATELY STAYS WITH THE SIMPLE EXAMPLE (the tip calculator) THROUGHOUT, NEVER showing a COMPLEX build; THIS creates an EXPECTATION ("when do we see something bigger?") that Lesson 27 is POSITIONED to FULFILL ("deeper... for MORE COMPLEX changes"); DEFERRING is PEDAGOGICALLY SOUND because: (1) it lets THIS lesson focus ENTIRELY on the LOOP ITSELF, with a SIMPLE EXAMPLE where EVERY STEP is EASY TO FOLLOW (Part 1's "obvious, quick answers"); (2) introducing COMPLEXITY HERE TOO would risk OBSCURING the LOOP (the PEDAGOGICAL POINT, per Question 6) with DETAILS about the COMPLEX EXAMPLE ITSELF; SEPARATING "learn the loop" (Lesson 26) from "apply the loop to complexity" (Lesson 27) lets EACH LESSON have a CLEAR, SINGULAR FOCUS ✅
- C) This question's premise is incorrect; Part 1 makes NO mention of "bigger" things, contradicting its EXPLICIT phrase "before applying it to something BIGGER"
- D) Part 5 argues that Lesson 27 will NOT discuss iteration at all, contradicting its EXPLICIT preview ("goes DEEPER on ITERATION for builds")

---

## 🔑 Key Takeaways
- A simple tool (tip calculator) is ideal for a first build because both "looks right?" and "works right?" can be answered in seconds — the same two questions apply to complex builds too, just take longer to verify
- "A slider to adjust tip percentage" demonstrates that a single description element can be both a functionality detail and a design choice — not all elements fall neatly into one category
- Showing concrete scenarios where "looks right" and "works right" diverge (clean-but-broken, or working-but-cluttered) makes Lesson 25's distinction undeniable rather than merely asserted
- The refinement-vs-direction criterion for builds: does a new request fit within the original concept's natural scope (refinement, like adding a split-among-people feature) or require a different concept entirely (direction, like a full expense-tracking app)?
- Lesson 2's "starting point, not one-shot oracle" applies to builds the same way it applied to first conversations — a refined build still isn't "final," just further along an ongoing process
- This lesson may go further than Lesson 12/24 in framing its scenario as instrumental — the tip calculator's value is explicitly the loop it demonstrates, not the calculator itself
- Deliberately deferring "something bigger" to Lesson 27 lets this lesson focus entirely on the loop with a simple example, before complexity is introduced separately

---

## ➡️ Next Lesson
**Lesson 27 — Module 5, Lesson 3: Iterating on a Build — When "Works Right?" Gets Less Obvious**

*"Lesson 26's tip calculator made 'looks right?'/'works right?' easy to check. Lesson 27 goes deeper: what happens when a change affects MULTIPLE parts of a build, or when 'works right?' isn't immediately obvious (an edge case, not just one test). This extends Lesson 11's refinement/direction framework and Lesson 7's accumulation to MULTI-STEP build iteration, before Lesson 28 covers WHERE building happens."*
