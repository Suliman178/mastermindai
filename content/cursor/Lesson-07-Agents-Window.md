# MastermindAI — Cursor Mastery
## Module 2 — Lesson 7
### "The Agents Window — Verification When You Weren't Watching"

---

## 🎯 Goal

By the end of this lesson you'll know when to use the Agents Window instead of running Agent Mode in your main session, and why the verification habit from Lesson 6 stops being optional the moment a task runs somewhere you weren't watching. The core idea: Lesson 6 gave you the choice to check in mid-task or let a well-scoped task run to completion. The Agents Window removes that choice entirely — you genuinely weren't there for any of it, which makes the final review the only verification you get.

---

## 📖 Lesson Text

**A large refactor gets handed to the Agents Window before lunch. It runs in the background — or hands off to the cloud entirely — while the work continues elsewhere: a different task in the main editor, or nothing related to Cursor at all. An hour later, the refactor is done. Nobody watched any of the intermediate steps. The only verification available now is the one waiting at the end.**

---

**What actually happens in the Agents Window**

Introduced in Cursor 3.0, the Agents Window lets a longer-running agent task execute without occupying your active session — running in the background while you work on something else, or handed off to cloud execution entirely, genuinely independent of your local machine being open. This is a different relationship between a task and your attention than anything in Module 2 so far: Lesson 6's Agent Mode assumed you were at least present, even if not watching every step. The Agents Window assumes you might not be present for any of it.

---

**When this is the right choice**

**Genuinely long-running tasks** — a large refactor, a comprehensive test suite, anything that would otherwise tie up your main session for an extended period — are the clear case. The value is real: you're not stuck watching progress bars, and the task keeps moving while you do something else.

**When it's not the right choice:** a task where the boundaries are genuinely uncertain, the kind Lesson 6 said benefits from checking in partway through. Handing an ambiguously-scoped task to the Agents Window removes your ability to redirect it before it drifts — you won't know until it's already finished.

---

**Why the final review isn't optional here, the way it was a choice in Lesson 6**

Lesson 6 gave you a real choice: check in mid-task, or trust a well-scoped task to run to completion and review it fully at the end. The Agents Window doesn't offer that choice — there was no mid-task checkpoint available, because you weren't in a position to provide one. That means the full, every-file diff review from Lesson 6 isn't one good option among several here. It's the only verification this task is ever going to get.

**The rule: before trusting an Agents Window task's output, review every file it touched, in full — with more scrutiny, not less, precisely because nothing about the process was observed along the way.** Treating a completed background task as more trustworthy because it "just worked" is exactly the wrong instinct — you have less information about how it got there than you would from a task you watched.

---

**A practical habit: scope even more explicitly for background tasks**

Given you won't be present to redirect mid-task, the explicit scope boundaries from Lesson 4 and Lesson 6 matter even more here than for a task run in your main session. A background task has no opportunity for you to notice drift early — the boundary has to hold entirely on its own, since there's no you checking in to catch it.

---

## 🎙️ Audio Script

*"A large refactor gets handed to the Agents Window before lunch. It runs in the background, or hands off to the cloud entirely, while the work continues elsewhere. An hour later, it's done. Nobody watched any of the intermediate steps. The only verification available now is the one waiting at the end.*

*The Agents Window lets a longer-running task execute without occupying your active session. This is a different relationship between a task and your attention than anything in this module so far — Lesson 6's Agent Mode assumed you were at least present. This assumes you might not be present for any of it.*

*Genuinely long-running tasks are the clear case — a large refactor, a comprehensive test run, anything that would otherwise tie up your session. It's not the right choice for a task with genuinely uncertain boundaries, the kind that benefits from checking in partway through — handing that to the Agents Window removes your ability to redirect before it drifts.*

*Lesson 6 gave you a real choice between checking in mid-task or trusting a well-scoped task to completion. The Agents Window doesn't offer that choice — there was no mid-task checkpoint available at all. That means the full diff review isn't one good option here. It's the only verification this task is ever going to get.*

*The rule: review every file it touched, in full, with more scrutiny, not less — precisely because nothing about the process was observed. A completed background task that just worked isn't more trustworthy for that reason. You actually have less information about how it got there than a task you watched.*

*And since there's no opportunity to notice drift early, explicit scope boundaries matter even more here — the boundary has to hold entirely on its own."*

---

## 🖥️ Visual Guide

**Screen 1:** A large refactor running in the background while other work continues — the actual use case this lesson describes.

**Screen 2:** Lesson 6's Agent Mode (present, choice to check in) next to the Agents Window (absent, no choice available) — the genuine difference in relationship to the task.

**Screen 3:** A genuinely long-running task versus an ambiguously-scoped one — which fits the Agents Window and which doesn't.

**Screen 4:** The mid-task checkpoint that exists for Agent Mode, shown crossed out for the Agents Window — no equivalent available.

**Screen 5:** "It just worked" reframed as less trustworthy, not more — since less was actually observed.

**Screen 6:** A scope boundary stated with extra explicitness specifically because no mid-task redirection is possible.

**Screen 7:** *"You have less information about how it got there."* Pause. *"Than a task you watched."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify a real, genuinely long-running task** — something that would tie up your main session for a meaningful stretch of time.

**Part 2 — Write an especially explicit scope statement** for it, more detailed than you might use for a shorter Agent Mode task, since there's no mid-task correction available.

**Part 3 — Hand it to the Agents Window** and work on something else entirely while it runs.

**Part 4 — When it's done, review every touched file in full**, applying more scrutiny than you might for a task you'd watched happen.

**Part 5 — The Decision Moment:** Notice your own instinct when the task comes back marked complete — did you feel more inclined to trust it because it "just worked," or did you actually apply the same or greater scrutiny this lesson calls for? If it's the first, that's the exact instinct this lesson exists to correct.

---

## ✅ Quiz

**Question 1:** What is the fundamental difference between the Agents Window and Lesson 6's description of Agent Mode running in the main session?

- A) The Agents Window is technically incapable of running tasks longer than one hour
- B) Agent Mode in the main session assumes you're at least present, even if not watching every step, giving you the option to check in mid-task; the Agents Window assumes you might not be present for any of it, running in the background or handed off to the cloud entirely, independent of your active attention ✅
- C) The Agents Window only works with tasks that don't involve any file changes
- D) Agent Mode requires a paid subscription while the Agents Window is available on all plans

**Question 2:** Why does the lesson describe an ambiguously-scoped task as "not the right choice" for the Agents Window, even though it might be a reasonable candidate for standard Agent Mode?

- A) Because Lesson 6 established that ambiguous tasks benefit from checking in partway through to catch and redirect drift before it goes too far — the Agents Window removes that mid-task checkpoint entirely, meaning any drift on an ambiguous task won't be caught until the task has already finished ✅
- B) Because ambiguously-scoped tasks are technically incompatible with cloud execution
- C) Because the Agents Window only supports tasks written in a single programming language
- D) Because ambiguous tasks always take longer to complete than clearly-scoped ones

**Question 3:** Why does the lesson state that the full diff review "isn't one good option among several" for Agents Window tasks, unlike the choice described in Lesson 6?

- A) Because diff review is technically disabled for any task run through the Agents Window
- B) Because Agents Window tasks are always too large for a complete diff review to be practical
- C) Because Lesson 6 offered a genuine choice between checking in mid-task or reviewing fully at the end for a well-scoped task; the Agents Window never offered a mid-task checkpoint at all, meaning the end-of-task review isn't one strategy among several — it's the only verification opportunity that task will ever get ✅
- D) Because full diff reviews are only necessary for tasks that failed to complete successfully

**Question 4:** Why does the lesson argue that a completed Agents Window task feeling like it "just worked" should not be treated as more trustworthy?

- A) Because Agents Window tasks are statistically more likely to contain errors than tasks run in the main session
- B) Because this framing only applies to tasks that took longer than the estimated completion time
- C) Because trustworthiness is determined entirely by the total number of files a task touches
- D) Because "just worked" is a claim about outcome that says nothing about process — since none of the intermediate steps were observed, there's actually less information available about how the task reached its result than there would be for a task watched in the main session, making extra scrutiny appropriate rather than reduced scrutiny ✅

**Question 5:** Why does the lesson recommend "even more explicit" scope boundaries for Agents Window tasks compared to standard Agent Mode tasks?

- A) Because the Agents Window technically requires longer prompts than standard Agent Mode regardless of content
- B) Because more explicit prompts are always processed faster by cloud execution
- C) Because there's no opportunity to notice and correct scope drift early when a task runs without your presence — the boundary has to hold entirely on its own, with no mid-task checkpoint available to catch drift before the task completes, unlike a task run in the main session ✅
- D) Because explicit scope boundaries are only relevant for tasks expected to take longer than one hour

**Question 6:** What does the Exercise's final Decision Moment — checking your own instinct toward a completed background task — actually test?

- A) Whether the learner's actual behavior matches the lesson's stated principle — noticing whether a completed task's "it just worked" feeling led to less scrutiny being applied, which would be exactly the wrong instinct this lesson is built to correct, versus genuinely applying the heightened review the lesson calls for ✅
- B) Whether the task was completed within the estimated time budget
- C) Whether the Agents Window's cloud execution performed reliably during the specific test run
- D) Whether the specific task chosen was appropriately scoped for the Agents Window in the first place

**Question 7:** What is the core mindset this lesson teaches?

- A) The Agents Window should be used for every task regardless of length, since it frees up the main session for other work
- B) A task that ran without your presence requires more verification scrutiny, not less, because nothing about its process was observed — the final review isn't one good verification option among several, it's the only one available, and a completed task feeling successful shouldn't be mistaken for evidence that less review is needed ✅
- C) The Agents Window and standard Agent Mode require identical verification approaches, since both ultimately produce a reviewable diff
- D) Scope boundaries become less important once a task is handed off to background or cloud execution, since the task is no longer directly observable anyway

---

## 🔑 Key Takeaways

- The Agents Window (Cursor 3.0) lets a task run in the background or hand off to the cloud entirely, independent of your active presence — a genuinely different relationship to the task than standard Agent Mode
- It's the right choice for genuinely long-running tasks; it's the wrong choice for ambiguously-scoped tasks that would benefit from a mid-task checkpoint that doesn't exist here
- Unlike Lesson 6's real choice between checking in and reviewing at the end, the Agents Window offers no mid-task checkpoint at all — the final review is the only verification opportunity
- A task that "just worked" should prompt more scrutiny, not less — less was actually observed about how it got there, not more
- Scope boundaries need to be even more explicit here, since there's no opportunity to notice and correct drift before the task completes

---

## ➡️ Next Lesson

**Lesson 8 — Design Mode: From Screenshot to Working Code**

*"This lesson covered verification when a task runs unwatched. Lesson 8 covers a completely different kind of input — a screenshot or mockup, not a text description — and the same structure-then-behavior gap this course will connect to a pattern already established elsewhere in this catalog."*
