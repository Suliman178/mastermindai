# MastermindAI — Replit Mastery
## Module 2 — Lesson 7
### "Debugging Without Burning Credits — Systematic Bug Resolution"

---

## 🎯 Goal

By the end of this lesson you'll have a systematic debugging workflow that resolves bugs in one or two Agent interactions rather than five or ten. The core idea: most debugging credit waste comes from vague bug reports that lead Agent to guess rather than diagnose. The systematic approach converts guessing into targeting.

---

## 📖 Lesson Text

**Debugging is where Replit sessions most commonly spiral into expensive loops. The pattern: something doesn't work → you tell Agent → Agent changes something → something else breaks → you tell Agent → repeat. This loop isn't Agent being bad at debugging; it's Agent being asked to debug without the information it needs to diagnose precisely. This lesson gives you the discipline to provide that information.**

---

**The anatomy of a debugging loop**

Understanding why debugging loops happen helps prevent them:

**Step 1 — Vague bug report:** "The form isn't working."
**Step 2 — Agent guesses:** Agent picks the most likely problem with forms — validation, perhaps — and fixes it.
**Step 3 — Wrong fix:** Agent fixed something that wasn't the problem. The form still doesn't work, now with a different symptom.
**Step 4 — Vague follow-up:** "It's still not working."
**Step 5 — Agent guesses differently:** Agent tries something else. Maybe the event handler.
**Step 6 — New problem:** Agent's change introduced a different issue.
**Step 7-10 — Loop continues.**

Each step is a checkpoint. At 5-10 steps, the debugging cost can exceed the original build cost.

The root cause: "the form isn't working" doesn't tell Agent which form element, what action the user took, what the expected behavior was, what actually happened, or what error (if any) appeared. Agent has to guess at all of this.

---

**The four-element bug report**

A bug report that eliminates guessing contains four elements:

**Element 1 — The action**
What specifically did the user do? Not "clicked the button" — "clicked the Submit button on the Add Task form with the task name field filled in and the due date left empty."

**Element 2 — The expectation**
What should have happened? "A new task should appear in the task list below the form with the entered name and today's date as the default due date."

**Element 3 — The actual behavior**
What actually happened? "Nothing happened — the form didn't clear, no task appeared in the list, and no error message was shown."

**Element 4 — The error (if any)**
What does the browser console show? "The console shows: 'Uncaught TypeError: Cannot read properties of null (reading 'push')' at tasks.js line 47."

The four-element report gives Agent: the exact user action, the correct expected behavior, the observed incorrect behavior, and (if available) the exact error location. Agent can diagnose without guessing.

**Combined:**
*"Bug: Clicking the Submit button on the Add Task form (task name filled, due date empty) does nothing. Expected: new task appears in list below with today as default due date. Actual: form doesn't clear, no task appears, no error message shown. Console error: 'Uncaught TypeError: Cannot read properties of null (reading 'push')' at tasks.js line 47. Fix this bug in Lite mode without touching the form validation code."*

---

**Getting the console error**

The most valuable element of a bug report is the console error — and many Replit users don't know how to find it.

**In Replit's preview panel:**
1. Right-click inside the preview → Inspect (or Ctrl+Shift+I / Cmd+Option+I)
2. Click the Console tab
3. Reproduce the bug (perform the action that causes it)
4. The error appears in red with a file name and line number

**What to include from the console:**
- The full error message text
- The file name and line number
- Any stack trace if present

If there's no console error: note that explicitly — "no console error appears when the bug occurs" is important information that rules out JavaScript errors.

**When you can't reproduce the error:**
Some bugs are intermittent or environment-specific. Note this: "This bug occurs approximately 50% of the time when submitting the form. I cannot reproduce it consistently. No console error appears."

---

**The pre-debug isolation technique**

Before sending a bug report to Agent, spend 60 seconds trying to isolate the bug yourself. Not fix it — isolate it.

**Isolation questions:**
- Does the bug happen every time, or only under specific conditions?
- Does the bug happen in a fresh browser tab, or only after previous actions?
- Does the bug affect a specific element, or multiple elements?
- Did this work previously? If so, what changed since it last worked?

Even partial isolation dramatically improves Agent's efficiency. "The bug only happens when the due date field is empty" narrows Agent's search space from the entire form to the due-date handling logic. Agent can fix a narrowed bug in one checkpoint; a non-isolated bug may take five.

---

**The rollback-before-debug technique**

When a bug appeared after Agent made changes in a previous session, the fastest debugging approach is often to identify the checkpoint before the bug appeared and describe the difference.

**The workflow:**
1. Check Version History in the workspace panel
2. Find the last checkpoint where the feature worked correctly
3. Compare that checkpoint to the current state
4. Identify what Agent changed between "working" and "broken"
5. Report this to Agent: "This feature worked at checkpoint [description]. It broke after Agent made changes to [specific area]. Please review what changed between those checkpoints and identify what introduced the regression."

This gives Agent a precise search space rather than asking it to debug the entire codebase.

---

**The "diagnose before fix" instruction**

For complex bugs where you're uncertain about the cause, explicitly ask Agent to diagnose before fixing:

*"Before making any code changes, analyze what might be causing [bug description]. Output your diagnosis — what you think the root cause is and where in the code it's occurring. I'll confirm before you make changes."*

This produces a diagnostic analysis rather than a fix attempt. You review the diagnosis:
- If it sounds right: "Your diagnosis is correct. Proceed with the fix."
- If it doesn't sound right: "That's not it — the issue is specific to [additional context]. Try again."

The "diagnose before fix" approach costs one text-response checkpoint (cheap) rather than one fix-attempt checkpoint (expensive) when the fix is wrong.

---

**When to use the shell for debugging**

Some bugs are environment issues rather than code issues — the wrong package version, a missing environment variable, a configuration problem. These are often faster to diagnose in the shell than through Agent.

Common shell debugging commands:
- `cat package.json` — check installed packages and versions
- `echo $VARIABLE_NAME` — check if an environment variable is set
- `node -e "require('package-name')"` — check if a package is correctly installed
- `curl http://localhost:3000/api/endpoint` — test an API endpoint directly

If the shell reveals the issue (wrong package version, missing env var), report it to Agent with the specific finding: "The dotenv package is not in package.json but is referenced in server.js line 3. Add it and configure it correctly."

---

**The credit-efficient debugging hierarchy**

From cheapest to most expensive debugging approach:

1. **Rollback** — if the bug was introduced by a recent Agent session, roll back to before it and re-specify the feature with more precision (fastest, zero cost)
2. **Shell diagnosis** — diagnose environment issues directly without Agent (one shell session, no checkpoint)
3. **Diagnose before fix** — ask Agent for a diagnosis in text before any code changes (one cheap text checkpoint)
4. **Four-element bug report in Lite mode** — precise report + cheapest mode for small bugs (one Lite checkpoint)
5. **Four-element bug report in Power mode** — for complex multi-file bugs (one Power checkpoint)
6. **Rollback and rebuild** — if Power mode debugging hasn't resolved after two attempts, sometimes faster to roll back to a known working state and rebuild with better specification

---

**The mindset:**

Debugging credit waste is almost entirely preventable with discipline. The investment is 60 seconds of isolation work and 2 minutes of structured bug report writing. The return is one checkpoint instead of five. Applied consistently, debugging discipline is the second-most impactful cost reduction after Design Mode — and it's the technique that feels most different from how people naturally approach bugs.

---

## 🎙️ Audio Script

*"Debugging is where Replit sessions most commonly spiral into expensive loops. The pattern: vague bug report → Agent guesses → wrong fix → new symptom → vague follow-up → Agent guesses differently → new problem → repeat. Each step is a checkpoint. At 10 steps, the debugging cost can exceed the original build cost. The root cause: 'the form isn't working' doesn't give Agent what it needs to diagnose precisely.*

*Four-element bug report: the specific action taken, what should have happened, what actually happened, and the console error if any. The console error is the most valuable element — right-click in the preview, Inspect, Console tab, reproduce the bug, copy the red error text and line number. If no console error, note that explicitly.*

*Pre-debug isolation: 60 seconds of your own investigation before sending Agent anything. Does it happen every time or only under specific conditions? Fresh browser or after previous actions? Did this work before — if so, what changed? Partial isolation dramatically narrows Agent's search space.*

*The rollback-before-debug technique: when a bug appeared after recent Agent changes, check Version History, find the last working checkpoint, identify what changed between working and broken, report the regression to Agent with that specific context.*

*The diagnose-before-fix instruction: ask Agent to analyze the root cause before making any changes. Review the diagnosis — if it sounds right, confirm and proceed; if not, provide more context. One diagnostic text checkpoint versus one wrong-fix code checkpoint — significantly different cost.*

*Credit-efficient debugging hierarchy from cheapest: rollback first, shell diagnosis for environment issues, diagnose-before-fix, four-element report in Lite, four-element report in Power, rollback-and-rebuild if Power failed twice.*

*Debugging credit waste is almost entirely preventable. 60 seconds of isolation work and 2 minutes of structured report writing replaces five-to-ten checkpoint loops."*

---

## 🖥️ Visual Guide

**Screen 1:** The debugging loop anatomy — vague report → wrong guess → wrong fix → new symptom — with checkpoint cost accumulation.

**Screen 2:** Four-element bug report — action, expectation, actual behavior, console error — with a complete example.

**Screen 3:** How to find the console error — step-by-step in Replit's preview panel.

**Screen 4:** Pre-debug isolation questions — the 60-second self-investigation.

**Screen 5:** Rollback-before-debug workflow — Version History → last working checkpoint → regression identification.

**Screen 6:** Credit-efficient debugging hierarchy — six approaches from cheapest to most expensive.

**Screen 7:** *"60 seconds of isolation + 2 minutes of structured reporting = one checkpoint instead of ten."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Console Access Practice:** Open your course project preview. Right-click and open the browser inspector. Click the Console tab. If there are any existing errors, note them.

**Part 2 — Bug Report Writing:** Take a bug you encountered in your Lesson 3 or 5 build. Rewrite it as a four-element bug report. Is the new version more specific than how you originally reported it?

**Part 3 — Isolation Practice:** For the same bug (or a new one if fixed), spend 60 seconds on isolation questions: does it happen every time, under what conditions, what changed before it appeared?

**Part 4 — Diagnose Before Fix:** For any current issue in your project, use the "diagnose before fix" instruction. Review Agent's diagnosis. Does it match your own isolation findings?

**Part 5 — The Decision Moment:** After this lesson, write your personal debugging rule: when specifically will you roll back vs diagnose vs use Lite vs use Power? Make it specific enough that you can apply it without thinking. That specificity is what prevents debugging loops.

---

## ✅ Quiz

**Question 1:** What is the root cause of most Replit debugging loops?

- A) Agent's debugging capability is limited — it can only identify simple bugs reliably
- B) Vague bug reports force Agent to guess at the root cause — each wrong guess is a checkpoint that costs credits and often introduces new issues; "the form isn't working" doesn't specify which form element, what action was taken, what the expected behavior was, what actually happened, or what error appeared; Agent guesses and is frequently wrong ✅
- C) Debugging requires Power mode which Agent uses inefficiently for simple bugs
- D) Replit's architecture makes debugging fundamentally slower than local development

**Question 2:** Why is the console error the most valuable element of a four-element bug report?

- A) Console errors are required by Replit's billing system to validate bug report charges
- B) Console errors contain the exact file name and line number where the error occurred — this gives Agent a precise location rather than a symptom description; Agent can navigate directly to the source of the error rather than searching the codebase for the likely cause; a console error converts Agent's task from "find and fix" to "fix at this specific location" ✅
- C) Console errors trigger a diagnostic mode in Agent that produces more accurate fixes
- D) Console errors are generated by Replit's testing system and confirm that the bug exists

**Question 3:** What does "pre-debug isolation" accomplish before sending a bug report to Agent?

- A) Isolation identifies the exact line of code that contains the bug — it pinpoints the issue without Agent's help
- B) Isolation narrows Agent's search space — even partial isolation (the bug only happens when the due date is empty) focuses Agent on a specific code path rather than the entire codebase; narrowed bugs are resolved in fewer checkpoints than unisolated bugs; the 60-second investment reliably returns multiple checkpoint savings ✅
- C) Isolation confirms whether the bug warrants using Power mode or Lite mode
- D) Isolation creates a reproducible test case that Agent can run to verify the fix

**Question 4:** When is the rollback-before-debug technique most effective?

- A) When the bug is present in the initial build — rollback reveals what Agent originally wrote
- B) When a bug appeared after specific Agent changes in a previous session — the last working checkpoint and the set of changes between that checkpoint and the broken state form a precise search space; rather than debugging the entire codebase, Agent can focus on what specifically changed between working and broken ✅
- C) When the bug occurs intermittently — rollback stabilizes intermittent bugs by reverting to a consistent state
- D) When the bug affects multiple components simultaneously — rollback isolates compound bugs more effectively than targeted reporting

**Question 5:** What is the primary benefit of the "diagnose before fix" instruction?

- A) Diagnosis produces a plan that must be approved, preventing unauthorized code changes
- B) It converts a potentially expensive fix-attempt into a cheap diagnostic exchange — if Agent's diagnosis is wrong, you've paid for one text response rather than one code modification; you can correct the diagnosis with additional context before Agent spends credits implementing a fix for the wrong problem ✅
- C) Diagnosis mode uses Lite mode automatically — diagnostic requests are always billed at the cheapest rate
- D) Diagnosis provides documentation of the bug — the diagnostic text can be saved for future reference

**Question 6:** What specific information should you include when reporting a regression bug (something that worked before and now doesn't)?

- A) The original feature specification and the current specification — Agent needs to compare the two versions
- B) The last checkpoint where the feature worked correctly and what Agent changed between that checkpoint and the current broken state — this gives Agent a precise regression context: not "find the bug" but "identify what changed between these two states that introduced this specific regression" ✅
- C) The date and time the feature last worked — temporal context helps Agent identify relevant model updates
- D) The credit cost of the original build — cost context helps Agent prioritize the most efficient fix approach

**Question 7:** What is the core mindset this lesson teaches about debugging in Replit?

- A) Debugging is inherently unpredictable — credit waste is unavoidable when Agent makes unexpected changes
- B) Debugging credit waste is almost entirely preventable through discipline — 60 seconds of isolation and 2 minutes of structured four-element bug reporting consistently replaces five-to-ten checkpoint debugging loops; the investment-to-return ratio is among the highest of any Replit skill; the discipline converts guessing (expensive) into targeting (cheap) ✅
- C) Debugging should be avoided by writing perfect specifications — good specifications eliminate bugs entirely
- D) Power mode is always the right choice for debugging — complex analysis requires maximum Agent capability

---

## 🔑 Key Takeaways

- Debugging loops happen because vague reports force Agent to guess — each wrong guess is a paid checkpoint
- Four-element bug report: specific action taken, expected behavior, actual behavior, console error with file/line number
- Console error location: preview panel → right-click → Inspect → Console tab → reproduce bug → copy red error text
- Pre-debug isolation: 60 seconds identifying conditions, consistency, and what changed — narrows Agent's search space
- Rollback-before-debug: for regression bugs, identify last working checkpoint and what changed — gives Agent precise search space
- Diagnose before fix: for complex bugs, get Agent's root cause analysis before any code changes — cheap text checkpoint vs expensive wrong-fix checkpoint
- Shell debugging: for environment issues (wrong packages, missing env vars) — faster than Agent for configuration problems
- Debugging hierarchy from cheapest: rollback → shell diagnosis → diagnose-before-fix → Lite bug report → Power bug report → rollback-and-rebuild
- The return on discipline: one checkpoint instead of five-to-ten

---

## ➡️ Next Lesson

**Lesson 8 — Database and Storage — Persistence Done Right**

*"Build and debug phases covered. Lesson 8 addresses the infrastructure layer that most apps eventually need: data persistence beyond localStorage. Setting up databases in Replit, designing schemas Agent can work with effectively, and the patterns that prevent the most common data layer mistakes."*
