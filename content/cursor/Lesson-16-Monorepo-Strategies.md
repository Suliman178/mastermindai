# MastermindAI — Cursor Mastery
## Module 4 — Lesson 16
### "Monorepos — When Correctly Scoped Still Crosses a Real Boundary"

---

## 🎯 Goal

By the end of this lesson you'll be able to work effectively within one package of a monorepo without quietly breaking a boundary another team depends on. The core idea: Lesson 11 taught you to scope work to a relevant subset of a large codebase. This lesson goes further — in a monorepo, a change can be scoped correctly by file location and still cross a real architectural boundary that file location alone never revealed.

---

## 📖 Lesson Text

**A change stays entirely within one package's files — exactly the scope that was stated, exactly what got reviewed. It also quietly changes a function's return type, a function three other packages import and depend on. Nothing about the diff review would have caught this. Every touched file was inside the intended scope. The boundary that actually mattered wasn't a file boundary at all.**

---

**Why monorepo work needs more than Lesson 11's scoping**

Lesson 11 taught scoping to a relevant subset of a large codebase — one service, one package — as the professional response to genuine scale. That's still correct, and it's not sufficient on its own for a monorepo specifically, where multiple genuinely separate projects live side by side, often depending on each other in ways that aren't visible from inside any single package's file list.

---

**The genuinely new failure mode: cross-package contamination**

This is different from Lesson 6's scope creep. Scope creep is Agent Mode touching *more files* than a task's stated boundary allowed — visible, catchable by reviewing every touched file. Cross-package contamination is different in kind: every touched file can be entirely within the intended package, and the change can still break something in a *different* package that depends on it — a shared function's signature, a shared type's shape, an assumption another team's code relies on.

**File-scope correctness and dependency-boundary correctness are two different claims.** A diff review confirming "nothing outside the intended files changed" says nothing about whether something *inside* those files, now changed, breaks a dependency relationship that isn't visible from the file list at all.

---

**The real skill: knowing the dependency graph, not just the file boundary**

Before a change to anything another package might depend on — a shared function, a shared type, a shared interface — the actual question isn't "does this stay within my package's files." It's "what else in this monorepo depends on the thing I'm about to change." Most monorepo tooling can surface this directly; the discipline is checking it before the change, not discovering it when another team's build breaks.

**A request that includes this context explicitly** — "this function is imported by packages X and Y; confirm the change doesn't break their usage" — gives Cursor the same precision advantage Lesson 4 established for any request, now aimed at a boundary that file location alone can't reveal.

---

**Why this matters more in a monorepo than a standard codebase**

In a single-project codebase, "everything in this repository is presumably yours to change" is usually a safe assumption. In a monorepo, it often isn't — other teams' code lives in the same repository, and a technically correct, well-scoped change to shared code can break something you never saw, owned by someone who finds out only when their own build fails.

---

## 🎙️ Audio Script

*"A change stays entirely within one package's files — exactly the scope that was stated. It also quietly changes a function's return type, a function three other packages import. Nothing about the diff review would have caught this. Every touched file was inside scope. The boundary that mattered wasn't a file boundary at all.*

*Lesson 11 taught scoping to a relevant subset of a large codebase. That's still correct, and it's not sufficient alone for a monorepo, where multiple genuinely separate projects live side by side, often depending on each other in ways invisible from inside any single package's file list.*

*This is different from Lesson 6's scope creep — files touched beyond the stated boundary, visible and catchable by review. Cross-package contamination is different in kind: every touched file can be entirely within the intended package, and the change can still break something in a different package that depends on it. File-scope correctness and dependency-boundary correctness are two different claims.*

*The real skill: before changing anything another package might depend on, the question isn't does this stay within my files — it's what else in this monorepo depends on the thing I'm about to change. Most monorepo tooling can surface this directly. The discipline is checking before the change, not discovering it when another team's build breaks.*

*A request including this context explicitly gives Cursor the same precision advantage from Lesson 4, now aimed at a boundary file location alone can't reveal. In a single-project codebase, everything is presumably yours to change. In a monorepo, it often isn't."*

---

## 🖥️ Visual Guide

**Screen 1:** A change entirely within one package's files, and a broken build in a completely different package — the actual risk this lesson exists to prevent.

**Screen 2:** Scope creep (Lesson 6, more files than intended) next to cross-package contamination (this lesson, correct files, wrong boundary crossed).

**Screen 3:** File-scope correctness and dependency-boundary correctness shown as two separate, distinct claims.

**Screen 4:** A dependency graph, showing which other packages actually import the function about to change.

**Screen 5:** A request explicitly naming the dependent packages, giving Cursor the context file location alone couldn't provide.

**Screen 6:** "Everything in this repo is mine to change" (single-project assumption) crossed out for a monorepo context.

**Screen 7:** *"File-scope correctness and dependency-boundary correctness are two different claims."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — In a real or practice monorepo**, identify a shared function, type, or interface that multiple packages depend on.

**Part 2 — Before changing it, check the actual dependency graph** — which other packages import or rely on it.

**Part 3 — Write the request including that dependency context explicitly**, per this lesson's example.

**Part 4 — Make the change and review it two ways**: confirm the file scope is correct, and separately confirm the dependent packages' usage still works as expected.

**Part 5 — The Decision Moment:** Think of a real change you've made recently to shared code in a monorepo, or a hypothetical one you might make soon. Did you (or would you have) checked the dependency graph beforehand, or only confirmed the file scope? If it's the second, that's the exact gap this lesson exists to close.

---

## ✅ Quiz

**Question 1:** Why couldn't reviewing every touched file catch the cross-package contamination risk described in the lesson's opening example?

- A) Because diff review tools are technically incapable of processing monorepo file structures
- B) Because every touched file was entirely within the intended package's scope — the problem wasn't an unexpected file being touched, it was a change inside the intended files breaking a dependency relationship with a different package, which isn't visible from the file list at all ✅
- C) Because this specific example only occurs when using Agent Mode rather than Composer
- D) Because monorepos technically disable diff review for changes affecting shared functions

**Question 2:** How does cross-package contamination differ specifically from Lesson 6's scope creep?

- A) They are actually the same failure mode, just described with different terminology in this lesson
- B) Scope creep only occurs in single-project codebases, while cross-package contamination is exclusive to monorepos
- C) Scope creep is Agent Mode touching more files than a task's stated boundary allowed, which is visible and catchable by reviewing every touched file; cross-package contamination is different in kind — every touched file can be entirely within the intended scope, while a change inside those files still breaks a dependency relationship with a different, untouched package ✅
- D) Cross-package contamination only affects changes made through the Agents Window, unlike scope creep

**Question 3:** Why does the lesson state that "file-scope correctness and dependency-boundary correctness are two different claims"?

- A) Because a diff review confirming that nothing outside the intended files changed says nothing about whether something inside those files, now changed, breaks a dependency relationship that isn't visible from the file list at all — verifying one doesn't verify the other ✅
- B) Because these two types of correctness are actually identical in practice, despite sounding different
- C) Because dependency-boundary correctness is only relevant for monorepos with more than ten packages
- D) Because file-scope correctness is determined automatically by Cursor, while dependency-boundary correctness requires no verification

**Question 4:** What does the lesson recommend checking "before a change to anything another package might depend on," rather than just confirming the file scope?

- A) The total number of lines of code in the package being modified
- B) Whether the change has been approved by every team in the organization
- C) The specific AI model being used to generate the change
- D) The actual dependency graph — which other packages import or rely on the specific function, type, or interface about to change — since this reveals a real risk that file location alone cannot show ✅

**Question 5:** Why does the lesson argue that monorepo work requires this additional discipline "more than" a standard, single-project codebase?

- A) Because monorepos are technically larger than single-project codebases in every case
- B) Because monorepo tooling is inherently less reliable than single-project tooling
- C) Because in a single-project codebase, assuming "everything in this repository is mine to change" is usually safe, while in a monorepo, other teams' code often lives in the same repository — meaning a technically correct, well-scoped change to shared code can break something owned by a team that only discovers the problem when their own build fails ✅
- D) Because this discipline only applies to monorepos using a specific programming language

**Question 6:** How does including dependency context explicitly in a request (naming which packages depend on a function being changed) connect to Lesson 4's precision principle?

- A) It gives Cursor the same kind of precision advantage Lesson 4 established for pointing directly at relevant files — now aimed at a boundary (dependency relationships) that file location alone can't reveal, extending the same underlying "point directly at what matters" discipline to a new kind of context ✅
- B) It doesn't connect; dependency context and Lesson 4's file-referencing precision address unrelated concerns
- C) This connection only applies to requests made through Chat, not Composer or Agent Mode
- D) Dependency context replaces the need for Lesson 4's @ mention technique entirely

**Question 7:** What is the core mindset this lesson teaches?

- A) Monorepos should be avoided in favor of separate, single-project repositories whenever possible, given their added complexity
- B) A change can be entirely correct with respect to its stated file scope while still crossing a real architectural boundary that file location alone never reveals — genuinely safe monorepo work requires checking the actual dependency graph before changing shared code, not just confirming which files were touched ✅
- C) Cross-package contamination is a rare, largely theoretical risk that doesn't warrant a dedicated verification habit in most monorepo work
- D) Dependency graphs are only relevant for monorepos containing more than five distinct packages

---

## 🔑 Key Takeaways

- Lesson 11's scoping to a relevant subset is necessary but not sufficient for monorepo work specifically
- Cross-package contamination is genuinely distinct from Lesson 6's scope creep — every touched file can be correctly scoped while still breaking a dependency relationship with an untouched package
- File-scope correctness and dependency-boundary correctness are two separate claims; confirming one doesn't confirm the other
- The real skill is checking the actual dependency graph before changing anything another package might rely on, not just confirming file scope after the fact
- Including dependency context explicitly in a request extends Lesson 4's precision principle to a boundary file location alone can't reveal
- Monorepo work carries this risk more than single-project work, since other teams' code sharing the same repository can break without the change author ever seeing it happen

---

## ➡️ Next Lesson

**Lesson 17 — Bugbot and Automated Code Review**

*"This lesson was about a boundary that isn't visible from file scope alone. Lesson 17 covers a different kind of invisible risk — trusting an automated reviewer's silence as evidence of correctness, when that silence might just mean this particular issue wasn't the kind of pattern it was built to catch."*
