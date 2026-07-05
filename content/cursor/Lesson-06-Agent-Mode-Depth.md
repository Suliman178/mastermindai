# MastermindAI — Cursor Mastery
## Module 2 — Lesson 6
### "Agent Mode in Depth — When Autonomy Drifts Past Its Own Scope"

---

## 🎯 Goal

By the end of this lesson you'll understand what Agent Mode actually does across a multi-step task, and the specific way its autonomy can quietly exceed the scope you gave it. The core idea: Lesson 2 introduced Agent Mode as autonomous execution within Composer. This lesson goes deeper into what "autonomous" actually means in practice — a real, multi-step process that can touch more than you asked it to, in ways a single diff review doesn't fully prepare you to catch.

---

## 📖 Lesson Text

**Agent Mode is asked to fix a failing test. It reads the test, finds the actual bug, fixes it — and along the way notices a helper function the test depends on has a related, adjacent issue. It "helpfully" fixes that too. The original test now passes. A second file also changed, for a reason that was never part of the original request.**

---

**What Agent Mode actually does across a task**

Lesson 2 described Agent Mode as executing terminal commands and iterating without approval at every step. In practice, that means a real loop: read relevant code, make a change, run something to check it, observe the result, adjust if needed, repeat until the task appears complete. This is genuinely more than a single edit — it's a process with its own internal decisions about what "related" work might be worth doing along the way.

---

**The genuinely new failure mode: scope creep during execution**

Lesson 3 taught you to read a diff fully before accepting it. That still matters here, but Agent Mode introduces something a single Composer diff doesn't: the autonomous process itself can decide, mid-task, that something adjacent to the original ask is worth touching too — and if you only review the file you expected to change, a second, unrequested change can pass by unnoticed.

**This isn't Agent Mode malfunctioning.** Fixing the adjacent issue might genuinely be reasonable, even correct. The problem is scope, not correctness: a change you didn't ask for and might not have reviewed as carefully, because it wasn't the file you were watching for.

---

**The extended verification this requires**

Lesson 3's diff-reading discipline extends directly here, with one addition: **review every file the entire multi-step process touched, not just the one you expected to change.** Agent Mode's summary of what it did is a starting point for finding out what changed — not a substitute for checking the actual diffs across all of it.

---

**Checking in mid-task versus letting it run**

Agent Mode can often be paused and reviewed partway through, not just at the end. For a task where the scope is genuinely well-defined and narrow, letting it run to completion and reviewing everything at the end is usually fine. For a task where you're less certain the boundaries are clear-cut — where "related" work might reasonably extend further than you intended — checking in partway through gives you a chance to redirect before autonomous execution has gone further than you wanted.

---

**Setting the right scope from the start**

The actual lever that prevents most scope creep isn't catching it after the fact — it's the same precise prompting from Lesson 4, now applied specifically to Agent Mode's autonomy. Stating explicitly what's in scope and what should be left alone, even if it seems tangentially related, gives the autonomous process a real boundary to work within, rather than leaving "related" open to its own judgment.

---

## 🎙️ Audio Script

*"Agent Mode is asked to fix a failing test. It finds the bug, fixes it — and along the way notices a helper function has a related issue, and fixes that too. The original test now passes. A second file also changed, for a reason that was never part of the original request.*

*Agent Mode's autonomy means a real loop — read, change, check, observe, adjust, repeat — not a single edit. That's genuinely more than Lesson 2's introduction covered, and it introduces something new: the process itself can decide, mid-task, that something adjacent is worth touching too.*

*This isn't Agent Mode malfunctioning. The problem is scope, not correctness — a change you didn't ask for, reviewed less carefully because it wasn't the file you were watching for.*

*Lesson 3's diff-reading extends directly here, with one addition: review every file the entire process touched, not just the one you expected. Agent Mode's own summary is a starting point, not a substitute for checking the actual diffs.*

*Agent Mode can often be paused mid-task, not just reviewed at the end. For a narrow, well-defined task, letting it run and reviewing everything after is usually fine. For a task where the boundaries feel less clear-cut, checking in partway through gives you a chance to redirect before autonomy has gone further than intended.*

*The actual lever that prevents most scope creep is precise prompting from Lesson 4, applied to autonomy specifically — stating explicitly what's in scope and what should be left alone, even if tangentially related, gives the process a real boundary instead of leaving it to its own judgment."*

---

## 🖥️ Visual Guide

**Screen 1:** A test fix that also quietly touches a second, unrequested file — the scope-creep risk this lesson exists to catch.

**Screen 2:** Agent Mode's real loop — read, change, check, observe, adjust, repeat — shown as an actual multi-step process, not a single action.

**Screen 3:** A single-file diff review (Lesson 3) next to a full multi-file review across an entire autonomous task — the extension this lesson requires.

**Screen 4:** Agent Mode's own task summary shown as a starting point, with the actual file-by-file diffs still needing individual review.

**Screen 5:** A narrow, well-defined task run to completion versus an ambiguous one checked in on partway through.

**Screen 6:** An explicit scope boundary stated in a prompt, preventing the adjacent-fix drift before it happens.

**Screen 7:** *"This isn't Agent Mode malfunctioning."* Pause. *"The problem is scope, not correctness."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Give Agent Mode a real, moderately complex task** — something with enough room that an adjacent "related" fix is plausible.

**Part 2 — Let it run to completion**, then review Agent Mode's own summary of what it did.

**Part 3 — Independently check every file that actually changed**, not just the ones mentioned prominently in the summary.

**Part 4 — If you find an unrequested but related change**, decide honestly: was it actually reasonable, or should it have been left alone? Either answer is fine — the point is that you're making that judgment deliberately, not missing the change entirely.

**Part 5 — The Decision Moment:** Rerun a similar task, this time with an explicit scope boundary stated upfront — naming specifically what should be left alone even if related. Compare the two outcomes. Did the explicit boundary actually change what Agent Mode touched?

---

## ✅ Quiz

**Question 1:** Why does the lesson describe Agent Mode's scope-creep risk as introducing "something a single Composer diff doesn't" prepare you for?

- A) Because Composer diffs are technically incapable of showing more than one file at a time
- B) Because Agent Mode's autonomous process can decide mid-task that something adjacent to the original request is worth touching too, and reviewing only the file you expected to change means a second, unrequested change can pass by unnoticed — a risk that doesn't exist in the same way for a single, bounded Composer edit ✅
- C) Because Agent Mode technically cannot be used for any task involving more than one file
- D) Because Composer diffs are only shown for changes made through Chat, not through any other capability

**Question 2:** Why does the lesson explicitly state that scope creep during Agent Mode execution "isn't Agent Mode malfunctioning"?

- A) Because the adjacent fix Agent Mode makes might genuinely be reasonable or even correct — the actual problem is that it exceeded the stated scope, not that the change itself was wrong; this is a scope issue, not a correctness or malfunction issue ✅
- B) Because Agent Mode is technically incapable of making any incorrect changes
- C) Because this framing is only accurate when Agent Mode is combined with the Agents Window
- D) Because scope creep only occurs when Agent Mode encounters an actual bug in the code it's reviewing

**Question 3:** How does this lesson's required verification extend Lesson 3's diff-reading discipline, rather than simply repeating it?

- A) It replaces diff-reading entirely with a new, unrelated verification method
- B) It only applies to tasks that took longer than ten minutes to complete
- C) It removes the need to review Agent Mode's own summary of what it did
- D) It requires reviewing every file the entire multi-step autonomous process touched, not just the one file that was expected to change — since Agent Mode's autonomy can span more files across a task than a single Composer request typically would, extending the same underlying discipline to cover a wider real scope ✅

**Question 4:** Why does the lesson describe Agent Mode's own task summary as "a starting point... not a substitute for checking the actual diffs"?

- A) Because Agent Mode's summaries are always technically inaccurate
- B) Because summaries are only generated for tasks using the Agents Window
- C) Because a summary describes what the process believes it did, which is a reasonable place to start looking, but doesn't substitute for independently verifying the actual file-by-file changes — the same "verify, don't assume" principle that applies to any AI-generated account of its own work ✅
- D) Because summaries take longer to read than reviewing the raw diffs directly

**Question 5:** According to the lesson, what determines whether a task should be let run to completion versus checked in on partway through?

- A) How narrow and well-defined the task's boundaries are — a genuinely narrow, well-defined task is usually fine to let run and review at the end, while a task where "related" work might reasonably extend further than intended benefits from checking in partway through, allowing redirection before autonomous execution has gone further than wanted ✅
- B) Whether the task involves more than a single programming language
- C) Whether the task is being run through the Agents Window or in the main session
- D) The total number of files present in the codebase, regardless of the task's actual scope

**Question 6:** Why does the lesson identify "explicit scope boundaries in the prompt" as "the actual lever that prevents most scope creep," rather than catching it after the fact through review?

- A) Because review-based catching is technically impossible for Agent Mode tasks specifically
- B) Because explicit scope boundaries eliminate the need for any post-task review whatsoever
- C) Because stating explicitly what's in scope and what should be left alone, even if tangentially related, gives the autonomous process a real boundary to operate within from the start, rather than leaving "related" work open to its own judgment — preventing the drift is more effective than only catching it after it's already happened ✅
- D) Because this technique only works when combined with Design Mode

**Question 7:** What is the core mindset this lesson teaches?

- A) Agent Mode should be avoided for any task where scope creep is even theoretically possible
- B) Agent Mode's genuine autonomy across a multi-step process means verification has to account for the full scope of what an entire task touched, not just the expected outcome — combined with precise, boundary-stating prompts that reduce how much judgment the autonomous process has to exercise about what counts as "related" in the first place ✅
- C) Any change Agent Mode makes beyond the literal original request should always be reverted, regardless of whether it's actually reasonable
- D) Scope creep is a rare edge case that doesn't warrant a dedicated verification habit

---

## 🔑 Key Takeaways

- Agent Mode's autonomy is a real, multi-step loop — read, change, check, adjust, repeat — not a single edit, and that process can decide mid-task to touch something adjacent to the original request
- Scope creep is not a malfunction — the adjacent change might be reasonable, but it exceeded the stated scope, which is a different problem than correctness
- Verification must extend to every file the entire task touched, not just the expected one — Agent Mode's own summary is a starting point, not a substitute for checking actual diffs
- Narrow, well-defined tasks are usually fine to let run to completion; less clearly bounded tasks benefit from checking in partway through
- Explicit scope boundaries in the prompt, extending Lesson 4's precise prompting, are the actual lever that prevents most scope creep before it happens

---

## ➡️ Next Lesson

**Lesson 7 — The Agents Window in Practice**

*"This lesson covered Agent Mode running in your active session, where you could check in whenever you chose. Lesson 7 covers what changes when a task runs in the background or hands off to the cloud entirely — including why the verification habit from this lesson matters even more when you weren't watching any of it happen."*
