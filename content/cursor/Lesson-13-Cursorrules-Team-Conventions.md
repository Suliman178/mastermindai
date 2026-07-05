# MastermindAI — Cursor Mastery
## Module 3 — Lesson 13
### ".cursorrules — Prompting Once, For the Whole Team"

---

## 🎯 Goal

By the end of this lesson you'll be able to encode a project's real conventions into a `.cursorrules` file, so every request — yours and your teammates' — automatically follows them without anyone restating the same context every single time. The core idea: everything in this course so far assumed one builder, prompting for themselves. This is the first lesson where more than one person's requests need to behave consistently, and the specific way that consistency can quietly break.

---

## 📖 Lesson Text

**Two developers on the same team ask Cursor to add a new API endpoint. One gets code following the team's actual naming convention and error-handling pattern. The other gets code that's technically correct but stylistically different — because only one of them happened to include that context in their request. Neither developer did anything wrong. Nobody had encoded the convention anywhere Cursor could find it automatically.**

---

**What `.cursorrules` actually does**

A `.cursorrules` file encodes project-specific conventions — coding style, naming patterns, architectural preferences, anything that should apply automatically rather than being restated in every request. Once it exists, Cursor applies those conventions to requests without anyone needing to include them explicitly, the same content that would otherwise sit inside a well-written prompt, now applied permanently and automatically instead of once.

---

**This is Lesson 4's precision, made permanent**

Lesson 4 taught precise, file-referencing prompting — writing what should happen, and what shouldn't be touched, every time. A `.cursorrules` file is the same discipline, written once for the whole team instead of restated by every person on every request. What belongs in this file specifically: the conventions genuinely stable enough to apply to *every* request in this codebase — naming patterns, error-handling style, architectural boundaries. What still belongs in individual prompts: the specifics of a single task, which change request to request and don't belong baked into a permanent rule.

---

**The genuinely new failure mode: an outdated rules file**

A `.cursorrules` file written once and never revisited becomes exactly the kind of stale reference this course has already named for other contexts — a source that was accurate when written, quietly falling out of sync with how the team actually works now. If the team's conventions evolved — a new error-handling pattern adopted, an old naming scheme deprecated — but the file wasn't updated, Cursor will confidently, consistently apply the *old* rules to every new request, for every person on the team, without anyone individually noticing anything wrong, because each result looks internally consistent even while it's consistently outdated.

**This is worse than one person's stale assumption**, precisely because it's shared: an individual habit that's slightly out of date affects one person's work. A stale `.cursorrules` file affects everyone using it, uniformly, which makes the problem both easier to overlook (nothing looks locally wrong) and more consequential once it's actually noticed.

---

**Keeping the file honest**

Treat `.cursorrules` the way any shared team resource should be treated — reviewed periodically, updated deliberately when conventions genuinely change, not written once at project start and assumed to remain accurate indefinitely. When a team convention changes, updating the file is part of that change, not an afterthought.

---

## 🎙️ Audio Script

*"Two developers ask Cursor to add a new API endpoint. One gets code following the team's actual convention. The other gets something technically correct but stylistically different — because only one of them happened to include that context. Neither did anything wrong. Nobody had encoded the convention anywhere Cursor could find it automatically.*

*A .cursorrules file encodes project conventions — coding style, naming, architectural preferences — applied automatically to every request, without anyone restating them.*

*This is Lesson 4's precision, made permanent. The same discipline, written once for the whole team instead of restated by every person on every request. What belongs in the file: conventions stable enough to apply to every request. What stays in individual prompts: the specifics of a single task, which change request to request.*

*The genuinely new failure mode: an outdated rules file. Written once, never revisited, it becomes exactly the kind of stale reference already named for other contexts in this course — accurate when written, quietly out of sync with how the team actually works now. If conventions evolved but the file didn't, Cursor confidently applies the old rules to every new request, for everyone, without anyone individually noticing, because each result looks internally consistent even while consistently outdated.*

*This is worse than one person's stale assumption, precisely because it's shared. An individual habit affects one person's work. A stale rules file affects everyone using it, uniformly — easier to overlook, and more consequential once actually noticed.*

*Treat this file the way any shared team resource should be treated — reviewed periodically, updated deliberately when conventions genuinely change, not written once and assumed accurate indefinitely."*

---

## 🖥️ Visual Guide

**Screen 1:** Two developers, two stylistically different results for the same request — the actual gap this lesson exists to close.

**Screen 2:** A `.cursorrules` file's contents shown directly — stable conventions, applied automatically.

**Screen 3:** Lesson 4's per-request precision next to `.cursorrules`' permanent, team-wide version of the same discipline.

**Screen 4:** An evolved team convention, and a `.cursorrules` file that never caught up — the stale-rules risk made concrete.

**Screen 5:** One person's stale habit (affects one person) next to a stale shared file (affects everyone, uniformly) — the shared-resource risk.

**Screen 6:** A periodic review moment, updating the file deliberately alongside a real convention change.

**Screen 7:** *"Each result looks internally consistent."* Pause. *"Even while it's consistently outdated."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify a real, stable convention** in a project you work on — naming, error handling, architectural pattern — something that should genuinely apply to every request, not just one.

**Part 2 — Write a `.cursorrules` file encoding it.**

**Part 3 — Send a request that would normally need that context restated**, and confirm the convention gets applied automatically without you including it.

**Part 4 — Deliberately imagine (or find, if one exists) a convention that's changed recently** in your project, and check whether your `.cursorrules` file reflects the current version or an outdated one.

**Part 5 — The Decision Moment:** If you're working with a team, when was your project's `.cursorrules` file last actually reviewed against current practice? If the honest answer is "not recently" or "never," that's the exact gap this lesson exists to name — not a hypothetical risk, a real, checkable one.

---

## ✅ Quiz

**Question 1:** Why did the two developers in the lesson's opening example get stylistically different results for the same kind of request?

- A) Because Cursor's underlying model changed between their two requests
- B) Because neither developer had access to Composer, only Chat
- C) Because the team's convention had never been encoded anywhere Cursor could find it automatically — only whichever developer happened to include that context in their individual request actually got code following it, since nothing was applying it consistently on its own ✅
- D) Because one developer used Agent Mode while the other used Composer

**Question 2:** How does a `.cursorrules` file relate to the precise prompting discipline taught in Lesson 4?

- A) It replaces Lesson 4's discipline entirely, making individual prompt precision unnecessary going forward
- B) It's the same underlying discipline — being explicit about what should happen — written once for a whole team's conventions rather than restated in every individual request; what's stable enough to apply universally belongs in the file, while task-specific details still belong in individual prompts ✅
- C) It only applies to requests made through Agent Mode, not Chat or Composer
- D) It has no actual relationship to Lesson 4's content and addresses a completely separate concern

**Question 3:** Why is a stale `.cursorrules` file described as "worse than one person's stale assumption," despite both being examples of outdated information?

- A) Because an individual's stale habit only affects that one person's work, while a stale shared file affects everyone using it uniformly — making the problem both easier to overlook (since each individual result looks internally consistent) and more consequential once it actually is noticed, since it's been affecting every team member's work the same way ✅
- B) Because stale rules files are technically harder to fix than an individual's outdated assumption
- C) Because stale rules files only occur on teams larger than ten people
- D) Because individual stale assumptions are always caught faster than shared file staleness, regardless of team size

**Question 4:** Why does the lesson recommend treating `.cursorrules` "the way any shared team resource should be treated," with periodic review, rather than writing it once at project start?

- A) Because `.cursorrules` files technically expire automatically after a fixed period
- B) Because periodic review is required by Cursor's terms of service for any project using this feature
- C) Because this recommendation only applies to teams working across multiple time zones
- D) Because a file written once and never revisited becomes exactly the kind of stale reference this course has already named in other contexts — accurate when written, but quietly falling out of sync as team conventions genuinely evolve over time, with nothing prompting a review unless one is deliberately scheduled ✅

**Question 5:** What specifically belongs in a `.cursorrules` file, according to the lesson, versus what should remain in individual prompts?

- A) Everything related to a project should be encoded in `.cursorrules`, eliminating the need for any task-specific detail in individual prompts
- B) Nothing should be encoded in `.cursorrules`; all context should always be provided fresh in each individual request
- C) Conventions genuinely stable enough to apply to every request in the codebase — naming patterns, error-handling style, architectural boundaries — belong in the file, while the specifics of a single task, which change from request to request, still belong in individual prompts rather than being baked into a permanent rule ✅
- D) Only conventions related to error handling belong in `.cursorrules`; all other conventions must be restated individually

**Question 6:** Why does the lesson describe this as "the first lesson where more than one person's requests need to behave consistently"?

- A) Because Modules 1 and 2 focused on an individual builder's own session-level skills — capability selection, diff review, precise prompting, cost-conscious diagnosis — none of which inherently required coordinating behavior across multiple different people working on the same codebase, which is the genuinely new dimension this lesson introduces ✅
- B) Because every lesson before this one technically required a single-user Cursor license
- C) Because .cursorrules files can technically only be created by a team's designated administrator
- D) Because this framing is inaccurate, since Module 2's Agents Window lesson already addressed multi-person coordination

**Question 7:** What is the core mindset this lesson teaches?

- A) `.cursorrules` files should be written once at project start and left unchanged, since modifying them risks introducing inconsistency
- B) A `.cursorrules` file extends Lesson 4's precision discipline to an entire team, applied automatically rather than restated per request — but because it's a shared, permanent resource rather than a one-time prompt, it requires periodic, deliberate review to avoid becoming a source of confidently, uniformly outdated guidance across everyone who relies on it ✅
- C) Team coordination around Cursor conventions is primarily a documentation concern with no real technical component
- D) Individual prompt precision (Lesson 4) and team-wide `.cursorrules` conventions serve entirely unrelated purposes with no shared underlying principle

---

## 🔑 Key Takeaways

- `.cursorrules` encodes project conventions that apply automatically to every request, rather than requiring each person to restate them individually
- This is Lesson 4's precise-prompting discipline made permanent and team-wide, with a clear division: stable conventions belong in the file, task-specific details stay in individual prompts
- The genuinely new failure mode: an outdated `.cursorrules` file confidently applies old conventions uniformly across every request and every team member, without any individual result looking locally wrong
- This is worse than one person's stale habit specifically because it's shared — easier to overlook, more consequential once noticed
- This is the first lesson in the course addressing multi-person consistency, rather than an individual builder's own session-level skills
- Treat `.cursorrules` as a living, periodically reviewed shared resource, not a one-time artifact written at project start

---

## ➡️ Next Lesson

**Lesson 14 — MCP and Tool Integrations**

*"Team conventions covered a shared, internal resource. Lesson 14 covers something with real external reach — connecting Cursor to systems and data outside the codebase entirely, and the same honest caution this catalog has already applied to a similar capability in a different tool."*
