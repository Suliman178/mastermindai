# MastermindAI — Cursor Mastery
## Module 4 — Lesson 18
### "Cloud Agents — When Two Correct Tasks Conflict With Each Other"

---

## 🎯 Goal

By the end of this lesson you'll be able to run multiple Cloud Agent tasks in parallel without their combined effects quietly conflicting. The core idea: Lesson 7 covered one task running in the background while you worked on something else. This lesson covers something genuinely different — several autonomous tasks running at the same time, each individually correct, and a new risk that only exists in the space between them.

---

## 📖 Lesson Text

**Two Cloud Agent tasks run in parallel — one adding a new field to a shared data model, another building a feature that reads from that same model. Each task, reviewed on its own, is entirely correct. Merged together, the second task's feature breaks, because it was built against the model's shape before the first task's change landed. Neither task did anything wrong. The problem lived entirely in the gap between them.**

---

**What's genuinely new about parallel Cloud Agent tasks**

Lesson 7 covered a single task running in the background or handed off to the cloud — one autonomous process, reviewed on its own once it completed. Running multiple Cloud Agent tasks at the same time is a different situation entirely: several autonomous processes, each with its own scope, potentially touching related or overlapping parts of the same codebase without any awareness of what the others are doing.

---

**The genuinely new failure mode: cross-task interference**

This is distinct from Lesson 6's scope creep and Lesson 16's cross-package contamination, though it shares a family resemblance with both. Scope creep is one task exceeding its own stated boundary. Cross-package contamination is one task correctly scoped by file but crossing a dependency boundary. **Cross-task interference is neither task exceeding anything — it's two separately correct tasks whose combined effect wasn't anticipated by either task's own scope statement**, because neither task's scope statement accounted for the other task existing at all.

---

**The real skill: checking for overlap before launching, not after merging**

Before running parallel Cloud Agent tasks, the actual question is whether their scopes touch anything related — the same shared resource, the same data model, files that import from each other. **This is the same underlying discipline as Lesson 16's dependency-graph check, now applied to concurrent agent work instead of concurrent human teams**: before launching task B, check whether it touches anything task A is also touching or depends on.

If two tasks genuinely don't overlap — entirely separate parts of a codebase, no shared dependencies — running them in parallel is exactly what Cloud Agents are for. If they do overlap, running them sequentially, with each one reviewed and merged before the next begins, avoids a conflict neither task's own review would reveal.

---

**Why reviewing each task individually isn't enough here**

Every prior verification discipline in this course confirmed something about *one* task's own correctness. Cross-task interference requires a different check: **does the combined result of multiple parallel tasks still make sense together**, not just does each one make sense on its own. Two tasks can each pass every individual review this course has taught and still conflict the moment they're merged, because the conflict only exists in their combination, not in either one alone.

---

## 🎙️ Audio Script

*"Two Cloud Agent tasks run in parallel — one adding a field to a shared data model, another building a feature that reads from that model. Each task, reviewed on its own, is entirely correct. Merged together, the second task breaks, because it was built against the model's shape before the first task's change landed. Neither task did anything wrong. The problem lived entirely in the gap between them.*

*Lesson 7 covered one task running in the background — reviewed on its own once complete. Running multiple Cloud Agent tasks at once is different — several autonomous processes, each with its own scope, potentially touching related parts of the same codebase without awareness of what the others are doing.*

*This is distinct from scope creep and cross-package contamination, though related to both. Cross-task interference is neither task exceeding anything — it's two separately correct tasks whose combined effect wasn't anticipated by either task's own scope statement, because neither statement accounted for the other task existing at all.*

*The real skill: before running parallel tasks, check whether their scopes touch anything related — the same shared resource, the same data model. The same discipline as Lesson 16's dependency check, now applied to concurrent agent work instead of concurrent human teams. If tasks genuinely don't overlap, parallel execution is exactly what Cloud Agents are for. If they do, running them sequentially avoids a conflict neither task's own review would reveal.*

*Every prior check in this course confirmed one task's own correctness. This requires a different check: does the combined result of multiple parallel tasks still make sense together — not just does each one make sense alone."*

---

## 🖥️ Visual Guide

**Screen 1:** Two Cloud Agent tasks, each individually correct, merging into a broken feature — the exact risk this lesson exists to prevent.

**Screen 2:** Scope creep, cross-package contamination, and cross-task interference shown as a related family, each genuinely distinct.

**Screen 3:** A pre-launch overlap check — two tasks' scopes compared for shared resources before either one starts.

**Screen 4:** Genuinely separate tasks running safely in parallel next to overlapping tasks run sequentially instead.

**Screen 5:** Lesson 16's dependency-graph check next to this lesson's parallel-task overlap check — the same discipline, concurrent agents instead of concurrent teams.

**Screen 6:** Two individually-passed reviews next to a combined-result check that only exists once both tasks are merged together.

**Screen 7:** *"Neither task did anything wrong."* Pause. *"The problem lived entirely in the gap between them."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify two real, genuinely separate tasks** you could run in parallel via Cloud Agents.

**Part 2 — Before launching either, check for overlap**: do they touch the same files, the same shared resource, the same data model?

**Part 3 — If they genuinely don't overlap, run them in parallel** and review each individually once complete.

**Part 4 — If you find (or can imagine) genuine overlap, run them sequentially instead**, with the first reviewed and merged before the second begins.

**Part 5 — The Decision Moment:** For any parallel tasks you do run, after both complete, specifically check the combined result — not just each task's own diff, but whether the two together still make sense. If you skipped this and only reviewed each task individually, that's the exact gap this lesson exists to close.

---

## ✅ Quiz

**Question 1:** Why is running multiple Cloud Agent tasks in parallel described as "a different situation entirely" from Lesson 7's single background task?

- A) Because parallel tasks technically require a more expensive Cursor plan than single background tasks
- B) Because Lesson 7 covered one autonomous process reviewed on its own once complete, while parallel Cloud Agent tasks involve several autonomous processes, each with its own scope, potentially touching related or overlapping parts of the same codebase without any awareness of what the others are doing — introducing a risk that doesn't exist when only one task runs at a time ✅
- C) Because parallel tasks can only be run using Design Mode, unlike single background tasks
- D) Because this distinction only applies to codebases using a monorepo structure

**Question 2:** How does cross-task interference differ specifically from both scope creep (Lesson 6) and cross-package contamination (Lesson 16)?

- A) Scope creep is one task exceeding its own stated boundary; cross-package contamination is one task correctly scoped by file but crossing a dependency boundary; cross-task interference is neither task exceeding anything — it's two separately correct tasks whose combined effect wasn't anticipated by either task's own scope statement, since neither accounted for the other task existing at all ✅
- B) Cross-task interference is actually identical to scope creep, just occurring across multiple simultaneous tasks instead of one
- C) Cross-task interference only occurs when both tasks are run through Design Mode simultaneously
- D) These three failure modes are unrelated and share no meaningful family resemblance

**Question 3:** Why does the lesson recommend checking for scope overlap "before launching," rather than reviewing each task's result individually after both complete?

- A) Because reviewing tasks individually after completion is technically impossible for Cloud Agent tasks
- B) Because a pre-launch overlap check is required by Cursor's terms of service for any parallel task execution
- C) Because individual review after the fact only confirms each task's own correctness — it doesn't reveal a conflict that only exists in the combination of two separately correct tasks, which is exactly the kind of risk a pre-launch overlap check is designed to catch before it becomes a real merge conflict ✅
- D) Because pre-launch checks are faster to perform than post-completion reviews, regardless of what they actually verify

**Question 4:** How does this lesson's overlap-checking discipline connect to Lesson 16's dependency-graph check?

- A) It doesn't connect; monorepo dependency checking and parallel task overlap checking address entirely unrelated concerns
- B) This connection only applies when both parallel tasks are also working within a monorepo structure specifically
- C) Lesson 16's dependency-graph check technically replaces the need for any overlap checking in this lesson
- D) This lesson applies the same underlying discipline as Lesson 16 — checking what else depends on or touches something before changing it — to a new context: concurrent autonomous agent work, rather than concurrent human teams working in a monorepo, but the same underlying "check before, not after" principle applies in both cases ✅

**Question 5:** Why does the lesson state that "reviewing each task individually isn't enough" for parallel Cloud Agent work?

- A) Because every prior verification discipline in this course confirmed something about one task's own correctness; cross-task interference requires a different check — whether the combined result of multiple parallel tasks still makes sense together — since two tasks can each pass every individual review this course has taught and still conflict once merged, because the conflict exists only in their combination ✅
- B) Because individual task review is technically disabled once tasks are run in parallel
- C) Because individual review only applies to tasks run through Composer, not through Cloud Agents
- D) Because this limitation only affects tasks involving more than three files each

**Question 6:** According to the lesson, what determines whether two tasks are safe to run in parallel versus needing to run sequentially?

- A) The total time each task is expected to take, regardless of what they actually touch
- B) Whether both tasks are being run by the same person or by different team members
- C) Whether their scopes touch anything related — the same shared resource, the same data model, files that import from each other; genuinely separate tasks with no shared dependencies are safe to run in parallel, while tasks with real overlap should run sequentially, with each reviewed and merged before the next begins ✅
- D) Whether either task involves a change to more than five files

**Question 7:** What is the core mindset this lesson teaches?

- A) Cloud Agents should only ever be used for a single task at a time, since parallel execution introduces unacceptable risk regardless of task scope
- B) Multiple autonomous tasks running in parallel can each be individually correct while still conflicting in a way neither task's own review would reveal — genuinely safe parallel execution requires checking for scope overlap before launching, and specifically verifying the combined result of merged tasks, not just each task's own individual correctness ✅
- C) Cross-task interference is a rare, largely theoretical concern that doesn't warrant a dedicated verification step in most real-world parallel task usage
- D) Sequential execution should always be preferred over parallel execution regardless of whether tasks actually overlap, since the added safety outweighs any efficiency gain

---

## 🔑 Key Takeaways

- Running multiple Cloud Agent tasks in parallel is genuinely different from Lesson 7's single background task — several autonomous processes with no awareness of each other's scope
- Cross-task interference is distinct from scope creep and cross-package contamination: two separately correct tasks whose combined effect wasn't anticipated by either task's own scope statement
- The real skill is checking for scope overlap before launching parallel tasks — the same underlying discipline as Lesson 16's dependency-graph check, applied to concurrent agent work
- Genuinely separate tasks are safe to run in parallel; overlapping tasks should run sequentially, each reviewed and merged before the next begins
- Reviewing each task individually confirms only its own correctness — the combined result of merged parallel tasks needs its own, separate check

---

## ➡️ Next Lesson

**Lesson 19 — Enterprise and Security Considerations**

*"Parallel task interference was a risk within a single team's own work. Lesson 19 goes further — organizational policy about what Cursor should ever be allowed to touch, decided by someone with authority over an entire team's usage, not by an individual developer scoping one task at a time."*
