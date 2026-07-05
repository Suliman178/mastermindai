# MastermindAI — Cursor Mastery
## Module 5 — Lesson 24
### "Multi-Session Projects — When Your Own Memory Is the Stale Index"

---

## 🎯 Goal

By the end of this lesson you'll be able to maintain real continuity across a project that spans weeks or months, not one sitting. The core idea: Lesson 11 taught that Cursor's own index can go stale after a structural change. This lesson covers a related but genuinely different risk — your own memory of why a decision was made three weeks ago going stale, which no reindex fixes, because the problem was never in Cursor's index at all.

---

## 📖 Lesson Text

**A specific architectural choice gets made in week one, for a real reason — a constraint, a tradeoff, something that made sense given what was known at the time. Six weeks later, mid-project, that choice looks questionable, and there's a real temptation to just change it. The reason it was made in the first place has faded. Nobody wrote it down. The choice that made sense in week one is being second-guessed by someone who no longer remembers why it was made — the same person, six weeks later.**

---

**Why this is genuinely different from Lesson 11's stale index**

Lesson 11 covered Cursor's own background index falling out of sync with a codebase's actual structure. This is a different failure entirely: **the index can be perfectly current, and the risk still exists**, because it lives in the builder's own memory of decisions, not in anything Cursor tracks automatically. A long-running project doesn't just risk Cursor forgetting what changed. It risks the person building it forgetting why anything was decided in the first place.

---

**The real mechanic: a living decision log**

Not a full journal of everything that happened — a specific, deliberate record of decisions that would otherwise be hard to reconstruct later: what was chosen, what the real alternative was, and why this option won given what was known at the time.

**What belongs in it:** genuine tradeoffs — "chose X over Y because of constraint Z" — not routine work that doesn't need justification later. A decision log padded with every minor choice becomes as useless as no log at all, since nobody will actually read it when it matters.

**When to write to it:** at the moment a real tradeoff decision is made, not retroactively weeks later when the actual reasoning has already started to fade — the same "capture it while it's fresh" principle that makes any record actually useful.

---

**Why this connects to, and extends, Lesson 13's `.cursorrules`**

`.cursorrules` encodes stable conventions, applied automatically to every request. A decision log is different: it's not something Cursor applies automatically, it's something a human — the same person building the project, weeks later, or a new person joining it — reads deliberately to reconstruct context that isn't recoverable from the code alone. Both solve the same underlying problem — tacit knowledge that isn't naturally persistent — but at different points: `.cursorrules` for ongoing conventions, a decision log for one-time tradeoffs made along the way.

---

**The actual test: could someone else pick this project up**

A genuinely useful decision log passes a specific test: could someone who wasn't there for the original decision — including your own future self, weeks later — understand why a specific choice was made, without having to reconstruct the reasoning from scratch. If the answer is no, the log isn't capturing what actually matters, regardless of how much it contains.

---

## 🎙️ Audio Script

*"An architectural choice gets made in week one, for a real reason. Six weeks later, mid-project, it looks questionable, and there's a real temptation to just change it. The reason it was made has faded. Nobody wrote it down. The choice is being second-guessed by the same person who made it, six weeks later, who no longer remembers why.*

*Lesson 11 covered Cursor's own index falling out of sync. This is different — the index can be perfectly current, and the risk still exists, because it lives in the builder's own memory, not anything Cursor tracks automatically.*

*The real mechanic: a living decision log. Not a full journal — a specific record of real tradeoffs: what was chosen, what the real alternative was, why this option won given what was known at the time. What belongs in it is genuine tradeoffs, not routine work. Write to it at the moment the decision is made, not retroactively weeks later when the reasoning has already started to fade.*

*This connects to, and extends, Lesson 13's .cursorrules — but differently. Rules apply automatically to every request. A decision log is read deliberately, by a human, to reconstruct context that isn't recoverable from the code alone. Both solve the same underlying problem — tacit knowledge that isn't naturally persistent — at different points.*

*The actual test: could someone who wasn't there for the original decision, including your own future self weeks later, understand why a choice was made without reconstructing the reasoning from scratch. If not, the log isn't capturing what actually matters."*

---

## 🖥️ Visual Guide

**Screen 1:** A week-one decision, made for a real reason, being second-guessed by the same person six weeks later who's forgotten why.

**Screen 2:** Lesson 11's stale Cursor index next to this lesson's stale human memory — genuinely different failure locations.

**Screen 3:** A decision log entry — choice, alternative, reasoning — captured at the moment of the tradeoff.

**Screen 4:** A padded, over-detailed log next to a focused one containing only genuine tradeoffs — the useful version and the useless one.

**Screen 5:** `.cursorrules` (applied automatically) next to the decision log (read deliberately) — same underlying problem, different mechanism.

**Screen 6:** A future self, weeks later, reading a real log entry and immediately understanding a past decision without reconstruction.

**Screen 7:** *"The index can be perfectly current."* Pause. *"And the risk still exists."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Think of a real, ongoing project** you've worked on for more than a few weeks.

**Part 2 — Identify one genuine tradeoff decision** you made early on that you might now struggle to fully explain.

**Part 3 — Write the decision log entry for it now, retroactively**, doing your best to reconstruct the real reasoning.

**Part 4 — Going forward, write the next genuine tradeoff decision to the log at the moment it's made**, not later.

**Part 5 — The Decision Moment:** Compare how hard Part 3 was against how easy Part 4 was. That difference — reconstructing a faded decision versus capturing a fresh one — is the actual argument for this habit, made concrete rather than asserted.

---

## ✅ Quiz

**Question 1:** Why is the risk in this lesson described as "genuinely different" from Lesson 11's stale-index risk?

- A) Because this risk only applies to projects using the Agents Window for background execution
- B) Because Cursor's own background index can be perfectly current while this risk still exists — the problem lives in the builder's own memory of why a decision was made, which isn't something Cursor tracks or can reindex, making it a fundamentally different failure location than anything covered in Lesson 11 ✅
- C) Because this risk is technically identical to Lesson 11's, just occurring on a longer timescale
- D) Because this risk only affects projects that also involve a monorepo structure

**Question 2:** What specifically belongs in a decision log, according to the lesson, and what should be deliberately left out?

- A) Every single change made to the project, regardless of significance, to create a complete historical record
- B) Only changes that were later reverted or proven incorrect, since successful decisions don't need justification
- C) Genuine tradeoff decisions — what was chosen, the real alternative, and why this option won given what was known at the time — while routine work that doesn't need later justification should be left out, since a log padded with every minor choice becomes as useless as no log at all ✅
- D) Only decisions made by the original project founder, excluding contributions from anyone who joined later

**Question 3:** Why does the lesson recommend writing to the decision log "at the moment a real tradeoff decision is made," rather than retroactively?

- A) Because writing at the moment of decision captures the actual reasoning while it's still fresh, the same "capture it while it's fresh" principle that makes any record genuinely useful — reasoning reconstructed weeks later, after it's already started to fade, risks being an inaccurate or incomplete account of what was actually considered at the time ✅
- B) Because retroactive log entries are technically incompatible with Cursor's file format requirements
- C) Because this recommendation only applies to decisions made using Agent Mode specifically
- D) Because decision logs technically cannot be edited once an entry has been created

**Question 4:** How does a decision log relate to `.cursorrules` from Lesson 13, and how do they genuinely differ?

- A) A decision log is simply an outdated version of `.cursorrules` that should be converted into rules format once enough entries accumulate
- B) They address completely unrelated problems with no meaningful connection between them
- C) `.cursorrules` and a decision log are functionally identical, differing only in file name
- D) Both address the same underlying problem — tacit knowledge that isn't naturally persistent — but at different points: `.cursorrules` encodes stable conventions applied automatically to every request, while a decision log records one-time tradeoff decisions that a human reads deliberately to reconstruct context, rather than something Cursor applies on its own ✅

**Question 5:** What is "the actual test" the lesson proposes for whether a decision log entry is genuinely useful?

- A) Whether someone who wasn't there for the original decision — including your own future self, weeks later — could understand why a specific choice was made without having to reconstruct the reasoning from scratch; if not, the entry isn't capturing what actually matters regardless of its length ✅
- B) Whether the entry was written within 24 hours of the decision being made
- C) Whether the entry has been reviewed and approved by at least one other team member
- D) Whether the entry is written in a specific, standardized template format

**Question 6:** Why does the lesson describe a decision log "padded with every minor choice" as "as useless as no log at all"?

- A) Because excessive log entries technically slow down Cursor's indexing process
- B) Because a log containing every minor decision alongside genuine tradeoffs makes it impractical for anyone to actually read through and find the entries that matter when they're needed — the value of the log depends on it containing only genuinely hard-to-reconstruct tradeoffs, not on its total volume of content ✅
- C) Because padded logs are technically incompatible with `.cursorrules` file formats
- D) Because this description only applies to logs maintained by teams larger than three people

**Question 7:** What is the core mindset this lesson teaches?

- A) Long-running projects should avoid making significant architectural decisions early on, since the reasoning behind them will inevitably be forgotten later
- B) A project's own index being current is sufficient to prevent any loss of important context over a multi-session timeline, making additional memory aids unnecessary
- C) A multi-session project risks losing something Cursor's own systems can't track or fix — the builder's own memory of why a genuine tradeoff decision was made — and a focused, deliberately maintained decision log, capturing reasoning at the moment it's fresh rather than reconstructing it later, is what actually preserves that context for a future self or a new team member ✅
- D) Decision logs should be maintained exclusively by AI tools rather than by the human builders making the actual tradeoff decisions

---

## 🔑 Key Takeaways

- This risk is genuinely different from Lesson 11's stale index — Cursor's own systems can be perfectly current while a builder's own memory of past decisions still fades
- A decision log should contain genuine tradeoff decisions specifically, not routine work — padding it with everything makes it as useless as having no log at all
- Write to the log at the moment of decision, not retroactively, since reconstructed reasoning risks being incomplete or inaccurate
- A decision log and `.cursorrules` address the same underlying tacit-knowledge problem at different points: automatic ongoing conventions versus deliberately-read one-time tradeoffs
- The real test of a useful entry: could someone who wasn't there, including a future self, understand the decision without reconstructing it from scratch

---

## ➡️ Next Lesson

**Lesson 25 — Final Capstone: One Real Project, Start to Finish**

*"This is the last lesson before the course's true final test — one substantial, real project, run from first task to shipped pull request, drawing on every decision rule, verification habit, and honest limitation this course has built across twenty-four lessons."*
