# MastermindAI — Cursor Mastery
## Module 3 — Lesson 15
### "Git and PR Workflows — Where Everything Comes Together"

---

## 🎯 Goal

By the end of this lesson you'll be able to use Cursor to prepare a pull request a real teammate can actually review, trust, and approve — not just working code, but code someone else can understand without having watched you build it. The core idea: every skill in Module 3 has been building toward this moment. A PR is where codebase context, model choice, team conventions, and any external integrations all show up in something another person has to make sense of, cold.

---

## 📖 Lesson Text

**A change is technically correct, passes every test, and gets rejected in review anyway — not because anything is wrong with it, but because the reviewer can't tell what it actually does or why, from the PR alone. The code works. The communication doesn't. This is the last mile every other skill in this course has been quietly building toward.**

---

**How Cursor connects to Git**

Cursor surfaces Git context directly — viewing diffs, understanding which branch you're on, using commit history as searchable context alongside the code itself. This isn't a new capability so much as it's every prior lesson's skill, now operating with awareness of the change's actual history, not just its current state.

---

**Why this is the integration point for the whole module**

A genuinely good PR draws on everything Module 3 built:

**Codebase context (Lesson 11)** — understanding what a change actually affects across the relevant scope, not just the files directly touched.

**Model choice (Lesson 12)** — matched to the actual complexity of the change being reviewed, since a hard architectural change deserves the same deliberate model selection when explaining it as when building it.

**Team conventions (Lesson 13)** — a PR that follows `.cursorrules` conventions doesn't just build correctly, it reads correctly to a reviewer who already knows what "normal" looks like for this codebase.

**External integrations (Lesson 14)**, if relevant — any MCP-connected system the change actually touches should be represented honestly in the PR, not left for a reviewer to discover independently.

---

**The real skill: a PR description that represents the diff honestly**

This is Lesson 3's diff-reading discipline, extended one step further. Reading a diff carefully confirmed the change matched your own intent. Writing a PR description well means representing that same diff to someone who wasn't there for any of the process — what changed, why, and what a reviewer should specifically pay attention to.

**A weak PR description** restates the task ("fixes the checkout bug") without explaining what was actually wrong or how the fix addresses it — leaving a reviewer to reconstruct your own diagnosis from the diff alone.

**A strong PR description** states the actual cause, the specific fix, and anything a reviewer should verify independently — the same precision from Lesson 4's prompting, now aimed at a human reader instead of Cursor itself.

---

**What Cursor can help with here, and what still requires your own judgment**

Cursor can help draft a PR description from the actual diff and commit history — a real, useful starting point. It cannot know what actually matters to your specific reviewer, or which part of the change genuinely deserves the most scrutiny. That judgment — what's worth a reviewer's attention versus what's routine — stays yours, the same way every capability in this course has assisted with mechanics while leaving judgment about what actually matters to the person using it.

---

## 🎙️ Audio Script

*"A change is technically correct, passes every test, and gets rejected in review anyway — not because anything is wrong with it, but because the reviewer can't tell what it actually does or why. The code works. The communication doesn't.*

*Cursor surfaces Git context directly — diffs, branch awareness, commit history as searchable context. Not a new capability so much as every prior skill now operating with awareness of a change's actual history.*

*This is the integration point for the whole module. Codebase context, understanding what a change actually affects. Model choice, matched to the complexity of explaining a change, not just building it. Team conventions — a PR following .cursorrules conventions doesn't just build correctly, it reads correctly to someone who already knows what normal looks like. External integrations, represented honestly rather than left for a reviewer to discover independently.*

*The real skill is Lesson 3's diff-reading discipline, extended one step further. Reading a diff confirmed a change matched your own intent. Writing a PR description well means representing that same diff to someone who wasn't there for any of it — what changed, why, and what deserves specific attention.*

*A weak description restates the task without explaining the actual diagnosis. A strong one states the actual cause, the specific fix, and what deserves a reviewer's specific attention — the same precision from Lesson 4, now aimed at a human reader instead of Cursor itself.*

*Cursor can draft a description from the actual diff and commit history — a real, useful starting point. It can't know what matters to your specific reviewer, or which part of the change genuinely deserves scrutiny. That judgment stays yours."*

---

## 🖥️ Visual Guide

**Screen 1:** A technically correct change, rejected in review — the communication gap this lesson closes.

**Screen 2:** Cursor's Git-aware context — diffs, branches, commit history — shown as every prior skill now history-aware.

**Screen 3:** Four Module 3 skills converging into one PR — context, model choice, conventions, integrations.

**Screen 4:** Lesson 3's private diff-reading next to this lesson's public PR description — the same discipline, now aimed at another person.

**Screen 5:** A weak PR description next to a strong one — restating the task versus explaining the actual diagnosis.

**Screen 6:** Cursor's draft description as a starting point, with a reviewer-specific judgment call still requiring the human author.

**Screen 7:** *"The code works."* Pause. *"The communication doesn't — and that's the last mile this module was built toward."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Pick a real change** you've made, or make a small real one now, in a real or practice repository.

**Part 2 — Use Cursor to draft a PR description** from the actual diff and commit history.

**Part 3 — Review that draft critically**: does it explain the actual cause and fix, or just restate the task? Does it flag what a reviewer should specifically verify?

**Part 4 — Revise it using your own judgment** about what actually matters for this specific change and this specific reviewer.

**Part 5 — The Decision Moment:** Imagine someone who knows nothing about this change reading only your PR description, not the code. Would they know what to actually look for when reviewing it? If not, that's the same gap this whole module has been building toward closing — and it's worth fixing before this PR goes out, not after a confused review comment comes back.

---

## ✅ Quiz

**Question 1:** Why does the lesson open with a technically correct change getting rejected in review, despite passing every test?

- A) Because automated tests are technically unreliable for verifying code correctness
- B) Because the reviewer specifically disagreed with the technical approach taken
- C) Because the code working correctly and the change being communicated clearly to a reviewer are two separate properties — a change can be entirely correct while still failing because the reviewer can't understand what it does or why from the PR alone, which is the actual gap this lesson addresses ✅
- D) Because this scenario only occurs on teams using a specific code review tool

**Question 2:** How does Cursor's Git integration relate to the capabilities covered in earlier lessons, according to the lesson?

- A) It's an entirely separate, unrelated capability with no connection to anything covered previously in this course
- B) It's less a new capability and more every prior lesson's skill now operating with awareness of a change's actual history — viewing diffs, branch context, and commit history as searchable context alongside the code itself, rather than a fundamentally new kind of interaction ✅
- C) It replaces every previous capability covered in Modules 1 and 2 with a Git-specific alternative
- D) Git integration only becomes relevant once a project has adopted `.cursorrules`, making it dependent on Lesson 13's content specifically

**Question 3:** Why does the lesson describe writing a PR description as "Lesson 3's diff-reading discipline, extended one step further"?

- A) Because reading a diff carefully confirms a change matches your own intent, a private verification step; writing a PR description well means representing that same diff honestly to someone who wasn't present for any of the process — extending the same underlying discipline from private verification to public communication ✅
- B) Because PR descriptions and diff reading use identical Cursor commands
- C) Because this connection is inaccurate; PR descriptions and diff reading are unrelated skills
- D) Because this extension only applies to changes touching more than five files

**Question 4:** What specifically distinguishes a "weak" PR description from a "strong" one, according to the lesson?

- A) Weak descriptions are always shorter than strong ones, regardless of content
- B) Strong descriptions must always include a complete line-by-line explanation of every changed file
- C) Weak descriptions are those written without using Cursor's drafting assistance at all
- D) A weak description restates the task without explaining the actual cause or how the fix addresses it, leaving a reviewer to reconstruct the diagnosis independently from the diff alone; a strong description states the actual cause, the specific fix, and what a reviewer should specifically verify — applying Lesson 4's prompting precision to a human reader instead of Cursor ✅

**Question 5:** Why does the lesson state that Cursor "cannot know what actually matters to your specific reviewer," even when it can draft a useful PR description?

- A) Because Cursor's PR drafting feature is fundamentally unreliable and shouldn't be used at all
- B) Because Cursor technically cannot access Git history for PR drafting purposes
- C) Because Cursor can draft a real, useful starting point from the actual diff and commit history, but judgment about what specifically deserves a reviewer's attention versus what's routine requires context about this particular reviewer and this particular team that Cursor doesn't have — the same pattern as every other capability in this course, which assists with mechanics while leaving judgment about what actually matters to the person using it ✅
- D) Because this limitation only applies to teams that haven't adopted a `.cursorrules` file

**Question 6:** How does a PR following a project's `.cursorrules` conventions (Lesson 13) benefit a reviewer specifically, beyond building correctly?

- A) A PR that follows the codebase's actual conventions reads as consistent with what a reviewer already recognizes as "normal" for that codebase, rather than requiring the reviewer to separately evaluate whether stylistic or structural choices are intentional deviations or genuine problems ✅
- B) Following established conventions is required by most code review tools before a PR can be submitted
- C) `.cursorrules` conventions have no actual effect on how a PR reads to a reviewer, only on how code compiles
- D) This benefit only applies to reviewers who personally wrote the original `.cursorrules` file

**Question 7:** What is the core mindset this lesson teaches?

- A) A pull request's only genuine requirement is that the underlying code changes are technically correct and pass all automated tests
- B) A genuinely good PR draws on every skill built across this module — codebase context, deliberate model choice, team conventions, honest representation of any external integrations — converging on the actual output a real team cares about: a change another person can understand, trust, and approve without having watched it get built ✅
- C) PR descriptions should always be generated entirely by Cursor without human review, since automated drafting is inherently more objective
- D) Code review is primarily a formality that doesn't meaningfully depend on how clearly a change is communicated, as long as the underlying logic is sound

---

## 🔑 Key Takeaways

- A technically correct change can still fail in review if it isn't communicated clearly — code correctness and reviewer understanding are separate properties
- Cursor's Git integration is less a new capability than every prior module skill now operating with awareness of a change's actual history
- Writing a PR description extends Lesson 3's private diff-reading discipline into public communication — representing a diff honestly to someone who wasn't there for the process
- A strong PR description states the actual cause, the specific fix, and what deserves a reviewer's specific attention — Lesson 4's precision, aimed at a human reader
- Cursor can draft a useful starting point from the diff and commit history, but judgment about what actually matters to a specific reviewer remains a human responsibility
- This lesson is the genuine integration point for Module 3 — codebase context, model choice, team conventions, and external integrations all converge here

---

## ➡️ Module 3 Complete — Module 4 Preview

**Module 3 is complete: codebase context at scale, deliberate model selection, team-wide conventions, external system integration with real caution, and PR communication that closes the loop on everything built so far.**

**Module 4 — Large-Scale Systems and Team Practices** begins next: monorepo strategies at genuine scale, Bugbot and automated code review, parallel task execution through Cloud Agents, enterprise and security considerations, and the credit economics of running Cursor across a real team, not just a single builder.
