# MastermindAI — Cursor Mastery
## Module 1 — Lesson 3
### "Your First Real Task — And the Habit That Actually Matters"

---

## 🎯 Goal

By the end of this lesson you'll have completed one real task in Cursor, moving through several of its capabilities in the natural sequence a real session actually requires. The core idea: Lesson 2 gave you a decision rule for choosing a capability in isolation. This lesson is about what happens when a real task doesn't stay inside one capability — and the one habit that determines whether Composer's proposed changes actually help you or quietly create new problems.

---

## 📖 Lesson Text

**A real task rarely lives inside one capability. You ask Chat what a function does, use Composer to change it, and watch Tab handle the small cleanup afterward — three capabilities, one task, in sequence. The place this goes wrong isn't picking the wrong capability. It's accepting what Composer proposes without actually reading it.**

---

**The natural flow of a real task**

Pick something small and real: a genuine bug in a small project, or a feature you actually want added. Notice how it naturally moves through capabilities rather than staying in one:

**Start with Chat** if you don't already understand the relevant code — ask what a function does, why a particular pattern is used, before touching anything.

**Move to Composer** once you know specifically what needs to change. Describe the change clearly — the same specification discipline that matters everywhere else: what should happen, and why, not just what to type.

**Let Tab handle the small stuff** as you review and adjust — completions for the minor edits that come up naturally while you're already in the code.

---

**The habit that actually matters: reading the diff**

Composer doesn't just make changes — it shows you a diff, a before-and-after, before those changes are applied. This is the single most important habit in this entire lesson, and it's the one most people skip once Composer starts feeling reliable.

**Read every proposed change before accepting it — not skim, read.** A proposed change can be syntactically correct, run without errors, and still not be what you actually meant, the same gap between "technically works" and "actually right" that's mattered in every AI tool this catalog has covered. The diff is where that gap becomes visible, if you actually look at it.

**What reading the diff catches:** a change touching a file you didn't expect it to touch. A fix that addresses the symptom you described but not the actual cause. A modification that works for the case you mentioned but breaks a related case you didn't think to specify. None of these are Cursor failing — they're the normal result of a description that was slightly less precise than it felt, caught at the one point where catching it is still cheap.

---

**When the proposed change isn't right**

Don't just reject and restart from scratch. Describe the specific gap — what the diff shows versus what you actually meant — the same targeted correction discipline as everywhere else: point at the specific difference, not "try again."

---

## 🎙️ Audio Script

*"A real task rarely lives inside one capability. You ask Chat what a function does, use Composer to change it, Tab handles the small cleanup after. Three capabilities, one task, in sequence. The place this goes wrong isn't picking the wrong capability. It's accepting what Composer proposes without actually reading it.*

*Pick something small and real. Start with Chat if you don't already understand the relevant code. Move to Composer once you know specifically what needs to change, describing it clearly. Let Tab handle the small stuff as you review and adjust.*

*The habit that actually matters: Composer shows you a diff before changes are applied, and reading it — actually reading it, not skimming — is the single most important habit in this lesson. A proposed change can be syntactically correct, run without errors, and still not be what you meant. The diff is where that gap becomes visible, if you look.*

*What reading the diff catches: a file touched that you didn't expect, a fix addressing the symptom but not the cause, a change that works for the case you mentioned but breaks one you didn't think to specify. None of this is Cursor failing. It's the normal result of a description slightly less precise than it felt, caught at the one point where catching it is still cheap.*

*When the proposed change isn't right, don't just reject and restart. Describe the specific gap — what the diff shows versus what you actually meant."*

---

## 🖥️ Visual Guide

**Screen 1:** A task moving through Chat, then Composer, then Tab in natural sequence — not one capability, three, in the order the task actually calls for.

**Screen 2:** Composer's diff view, shown as the actual decision point — before/after, not yet applied.

**Screen 3:** A diff skimmed versus a diff actually read — the same output, two very different levels of scrutiny.

**Screen 4:** A syntactically correct, error-free change that's still wrong — the gap the diff makes visible.

**Screen 5:** An unexpected file touched by a proposed change, caught only by actually reading the diff.

**Screen 6:** A specific gap named precisely, versus a vague "try again" — the targeted correction that actually works.

**Screen 7:** *"None of this is Cursor failing."* Pause. *"It's a description slightly less precise than it felt."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Pick a real, small task** in a real or practice codebase — a genuine bug or a small feature.

**Part 2 — Use Chat first** if you don't already understand the relevant code.

**Part 3 — Use Composer to propose the change**, describing it as clearly as you can.

**Part 4 — Read the full diff before accepting anything.** Actually check: does this match what you meant? Does it touch anything you didn't expect?

**Part 5 — The Decision Moment:** If the diff wasn't quite right, name the specific gap and send a targeted correction rather than starting over. If it was right the first time, look again — was it right because your description was genuinely precise, or because you got lucky on a simple task? That distinction matters more once tasks get harder.

---

## ✅ Quiz

**Question 1:** Why does the lesson identify "accepting what Composer proposes without actually reading it" as the real risk, rather than choosing the wrong capability?

- A) Because Composer technically cannot produce incorrect changes once a request has been clearly described
- B) Because a proposed change can be syntactically correct and run without errors while still not matching what was actually meant — the diff is where that gap becomes visible, but only if it's actually read rather than skimmed or accepted reflexively ✅
- C) Because capability selection is no longer relevant once Lesson 2's decision rule has been learned
- D) Because this risk only applies to tasks touching more than three files simultaneously

**Question 2:** Why does a real task typically move through Chat, Composer, and Tab in sequence, rather than staying within one capability?

- A) Cursor technically requires switching capabilities every few minutes to prevent session timeouts
- B) Each capability can only be used for a fixed, limited amount of time before switching is required
- C) A real task naturally has different needs at different points — understanding before changing, a described and reviewed change for the substantive edit, small natural completions during cleanup — and each of those needs matches a different one of the capabilities covered in Lesson 2's decision rule ✅
- D) This sequence is arbitrary and any single capability could handle the entire task equally well

**Question 3:** What three specific things does the lesson identify as catchable by actually reading a diff, rather than skimming it?

- A) Spelling errors, indentation inconsistencies, and missing semicolons
- B) The total number of lines changed, the time taken to generate the change, and the specific AI model used
- C) Whether the change follows the codebase's existing naming conventions, whether it includes comments, and whether it compiles successfully
- D) A file touched that wasn't expected, a fix addressing the symptom but not the actual cause, and a modification that works for the mentioned case but breaks a related, unspecified one — each representing a real gap between what was described and what was actually needed ✅

**Question 4:** Why does the lesson describe a syntactically correct, error-free proposed change as potentially still being wrong?

- A) Because Cursor's error-checking only applies to syntax, not to whether the change matches the actual intent behind the request — the same gap between "technically works" and "actually right" that matters across every AI tool, now specifically visible in a diff if someone actually looks at it ✅
- B) Because syntactically correct code is always slower to execute than code with minor stylistic issues
- C) Because error-free changes are automatically flagged as suspicious by Cursor's own internal review process
- D) Because this scenario is purely hypothetical and doesn't actually occur in real Cursor usage

**Question 5:** Why does the lesson recommend describing "the specific gap" rather than simply rejecting an incorrect proposed change and starting over?

- A) Naming the specific difference between what the diff shows and what was actually meant gives Cursor something precise to correct, the same targeted-correction discipline that applies broadly — a vague "try again" doesn't communicate what actually needs to change, risking another imprecise result ✅
- B) Restarting from scratch is technically impossible once Composer has proposed a change
- C) This recommendation only applies to changes that touch more than one file
- D) Starting over always produces a worse result than making a targeted correction, regardless of how significant the original gap was

**Question 6:** Why does the lesson suggest questioning whether a correct-on-the-first-try diff was "right because the description was genuinely precise, or because of a simple task," in the Decision Moment?

- A) Because Cursor is technically incapable of producing correct results on simple tasks
- B) Because this question only matters for tasks involving more than one programming language
- C) Because a description's precision matters more as tasks get harder — a vague description might happen to work on something simple by chance, but that same imprecision would likely produce a wrong result on a more complex task, making it worth distinguishing genuine specification skill from a lucky, low-stakes outcome ✅
- D) Because complex tasks are always handled by Agent Mode rather than Composer, making this distinction irrelevant for Composer specifically

**Question 7:** What is the core mindset this lesson teaches?

- A) Composer's diff review step is an optional formality that can be skipped once a user has gained sufficient experience with Cursor
- B) The real risk in a first real task isn't which capability gets chosen, but whether proposed changes actually get read before being accepted — a technically correct, error-free change can still miss the actual intent, and reading the diff is the one point where that gap is still cheap to catch ✅
- C) Every task should be completed using a single capability from start to finish, to avoid the complexity of switching between them
- D) Rejecting an incorrect proposed change and starting completely over is always more efficient than describing a specific, targeted correction

---

## 🔑 Key Takeaways

- A real task naturally moves through multiple capabilities in sequence, matching each part of the task to Lesson 2's decision rule as it actually unfolds
- The real risk isn't capability selection — it's accepting Composer's proposed changes without actually reading the diff
- A syntactically correct, error-free change can still miss the actual intent — the diff is where that gap becomes visible, but only if it's genuinely read
- Reading a diff specifically catches: unexpected files touched, symptom-only fixes, and changes that work for the mentioned case but break an unspecified related one
- When a proposed change isn't right, name the specific gap rather than rejecting and restarting from scratch
- A correct-on-the-first-try result is worth questioning honestly: genuine precision, or a simple task that happened to work anyway

---

## ➡️ Next Lesson

**Lesson 4 — Prompting Cursor Effectively**

*"This lesson taught you to read what Cursor proposes. Lesson 4 is about what you send it in the first place — including a genuinely Cursor-specific skill: pointing directly at the files that actually matter, rather than leaving Cursor to guess which parts of your codebase are relevant."*
