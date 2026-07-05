# MastermindAI — Cursor Mastery
## Module 3 — Lesson 11
### "Codebase Context at Real Scale — When the Index Itself Goes Stale"

---

## 🎯 Goal

By the end of this lesson you'll understand how Cursor actually finds relevant code across a large, professional codebase, and the specific way that process can quietly go wrong. The core idea: Lesson 4 taught you to point directly at files with @ mentions. That works well on a codebase you can hold a mental map of. On something genuinely large — a real monorepo, hundreds of thousands of lines — Cursor relies on something else entirely: a background index, and that index can become stale in ways a single @ mention never warned you about.

---

## 📖 Lesson Text

**A large refactor moves a function from one file to another. A week later, someone asks Cursor a question that should surface that moved function — and Cursor's answer points to where the function used to live. Nothing about the request was wrong. The index Cursor was searching against simply hadn't caught up.**

---

**How Cursor actually finds relevant code at scale**

Lesson 4 covered @ mentions — pointing directly at a specific file, which works well when you already know exactly where something lives. On a genuinely large codebase, you often don't, and neither does a request that relies purely on Cursor's ability to guess. Cursor addresses this with a background index: a semantic map of the codebase, built and maintained continuously, that lets it find relevant code even without a perfect @ mention pointing the way.

---

**The genuinely new failure mode: a stale index**

This index is built once and then maintained — not rebuilt fresh on every single request. After a significant change — a large refactor, a branch switch, a major merge — the index can lag behind what the codebase actually looks like right now. The result is a confident, specific-sounding answer built on outdated information, the same category of risk as a stale document elsewhere in this catalog, now applied to the codebase's own structure instead of an external reference file.

**This is genuinely different from a wrong @ mention.** An @ mention that points to the wrong file is your own mistake, visible and fixable immediately. A stale index producing a wrong answer looks identical to a correct one — fluent, specific, confidently wrong — until you actually check it against what's currently true.

---

**When to suspect the index, not the request**

If Cursor's answer references code that seems to have moved, been renamed, or no longer exists the way described — especially right after a significant structural change to the codebase — that's the signal to suspect the index itself, not assume you asked the wrong question. Many Cursor setups allow a manual reindex trigger for exactly this situation.

---

**When even a fresh index isn't enough: scoping work on truly massive codebases**

On a codebase large enough — hundreds of thousands of lines, a genuine monorepo — even an accurate index and Max Mode's expanded context window have real limits. The professional skill here isn't fighting that limit; it's **deliberately scoping work to a relevant subset** — one package, one service, one module within the monorepo — rather than treating the entire codebase as the working context for every request.

**A request scoped to the actual service you're working in**, using @ mentions for the specific files within that scope, will consistently outperform a broader request that relies on Cursor correctly guessing which of hundreds of thousands of lines actually matter — the same precision discipline from Lesson 4, now applied at a scale where it stops being optional.

---

## 🎙️ Audio Script

*"A large refactor moves a function from one file to another. A week later, someone asks a question that should surface that function — and Cursor's answer points to where it used to live. Nothing about the request was wrong. The index simply hadn't caught up.*

*Lesson 4 covered @ mentions — pointing directly at a file you already know. On a genuinely large codebase, you often don't, and Cursor addresses this with a background index — a semantic map, built and maintained continuously, letting it find relevant code without a perfect mention pointing the way.*

*The genuinely new failure mode: this index isn't rebuilt fresh on every request. After a significant change — a large refactor, a branch switch — it can lag behind what the codebase actually looks like. The result is a confident, specific answer built on outdated information — the same risk category as a stale document elsewhere in this catalog, now applied to the codebase's own structure.*

*This is genuinely different from a wrong @ mention, which is your own mistake, visible immediately. A stale index producing a wrong answer looks identical to a correct one until you actually check it.*

*If Cursor references code that seems to have moved or no longer exists as described, especially right after a structural change, suspect the index itself, not your own request — many setups allow a manual reindex for exactly this.*

*On a codebase large enough that even a fresh index and Max Mode hit real limits, the professional skill is deliberately scoping work to a relevant subset — one package, one service — rather than treating the entire codebase as context for every request. Precision that was optional at smaller scale stops being optional here."*

---

## 🖥️ Visual Guide

**Screen 1:** A moved function, and Cursor's answer still pointing to its old location — the stale-index failure made concrete.

**Screen 2:** @ mentions (Lesson 4, pointing directly) next to the background index (this lesson, finding relevant code without a perfect mention).

**Screen 3:** A wrong @ mention (visible, your own mistake) next to a stale-index answer (invisible, confidently wrong).

**Screen 4:** A significant structural change — refactor, branch switch, merge — flagged as the trigger to suspect the index.

**Screen 5:** A manual reindex option, shown as the actual fix once staleness is suspected.

**Screen 6:** A request scoped to one service within a monorepo, next to a broad, unscoped request across the entire codebase.

**Screen 7:** *"A stale index producing a wrong answer looks identical to a correct one."* Pause. *"Until you actually check it."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — In a real or practice codebase of meaningful size**, ask Cursor a question that should require finding relevant code without a direct @ mention.

**Part 2 — Make a structural change** — move a function, rename something significant — and ask a related question again without manually reindexing.

**Part 3 — Check whether the answer reflects the change** or still references the old structure.

**Part 4 — If it doesn't, trigger a manual reindex** (if your setup supports it) and ask again.

**Part 5 — The Decision Moment:** If you're working in a genuinely large codebase, identify the specific subset — one service, one package — you actually work within most often. Would scoping your requests to that subset by default, rather than letting Cursor search the whole repo, likely improve precision for your actual daily work?

---

## ✅ Quiz

**Question 1:** Why does Cursor rely on a background index rather than only @ mentions once a codebase reaches real professional scale?

- A) Because @ mentions are technically disabled once a codebase exceeds a certain file count
- B) Because @ mentions work well when you already know exactly where something lives, but on a genuinely large codebase you often don't — the background index lets Cursor find relevant code even without a perfect mention pointing the way ✅
- C) Because the background index is required to enable Max Mode
- D) Because @ mentions only function correctly within a single file, not across a codebase

**Question 2:** Why is a stale index described as "genuinely different from a wrong @ mention"?

- A) Because a wrong @ mention is your own mistake, visible and immediately fixable; a stale index producing a wrong answer looks identical to a correct one — fluent, specific, confidently wrong — until it's actually checked against what's currently true, making it a fundamentally harder problem to notice ✅
- B) Because stale indexes only occur in codebases larger than one million lines
- C) Because wrong @ mentions are corrected automatically by Cursor, while stale indexes require manual intervention
- D) Because stale indexes only affect codebases using multiple programming languages

**Question 3:** What specifically should prompt suspicion that an answer might be based on a stale index, rather than assuming the request itself was flawed?

- A) Any answer that takes longer than a few seconds to generate
- B) Any answer involving more than three files simultaneously
- C) Cursor referencing code that seems to have moved, been renamed, or no longer exists as described — especially right after a significant structural change to the codebase, like a large refactor or branch switch, which is exactly when the index is most likely to have fallen behind ✅
- D) Any request made using Chat rather than Composer or Agent Mode

**Question 4:** Why does the lesson recommend "deliberately scoping work to a relevant subset" on truly massive codebases, rather than relying on an accurate index alone?

- A) Because indexes are technically limited to a maximum of 10,000 files regardless of codebase size
- B) Because scoping is required by Cursor's terms of service for any codebase exceeding a certain size
- C) Because scoped requests are always processed using a different, faster underlying model
- D) Because even an accurate index and Max Mode's expanded context window have real limits on a codebase large enough — hundreds of thousands of lines, a genuine monorepo — making deliberate scoping to one package or service a more reliable approach than treating the entire codebase as context for every request ✅

**Question 5:** How does this lesson's scoping recommendation extend Lesson 4's precision principle, rather than introducing an unrelated concept?

- A) It doesn't extend Lesson 4; scoping and @ mentions are unrelated techniques covered separately
- B) Lesson 4 established that pointing directly at relevant files beats relying on Cursor's guess, at the scale of an individual request; this lesson applies that same underlying precision instinct at a larger scale — scoping to a relevant subset of a monorepo, rather than letting an entire massive codebase serve as undifferentiated context — extending precision from "which files" to "which part of the codebase" ✅
- C) This lesson replaces Lesson 4's @ mention technique entirely with a new scoping-only approach
- D) Scoping only applies to tasks run through the Agents Window, making the connection to Lesson 4 irrelevant here

**Question 6:** Why does the lesson compare a stale index's risk to "a stale document elsewhere in this catalog"?

- A) Because the stale-index risk shares the same underlying shape as a stale-reference-document risk covered in a different course in this catalog — information that was once accurate becoming outdated while the system continues to confidently reference it as current, just applied here to a codebase's own structure rather than an external document ✅
- B) Because both risks are caused by the exact same underlying technical mechanism
- C) Because this comparison is inaccurate and the two risks are actually unrelated
- D) Because stale documents and stale indexes both require the exact same fix (a manual reindex) regardless of context

**Question 7:** What is the core mindset this lesson teaches?

- A) Background indexing eliminates the need for the precise @ mention discipline taught in Lesson 4, since Cursor can now find relevant code automatically
- B) Stale indexes are a rare, largely theoretical concern that doesn't warrant a specific verification habit
- C) At real codebase scale, a confident, fluent answer from Cursor can be built on a stale index rather than current reality, making it worth suspecting the index specifically after structural changes rather than assuming a wrong request — and deliberately scoping work to a relevant subset becomes the more reliable form of the precision discipline already established in Lesson 4 ✅
- D) The largest possible context window should always be used by default, regardless of the actual scope of a given task

---

## 🔑 Key Takeaways

- On a genuinely large codebase, Cursor relies on a background semantic index, not just @ mentions, to find relevant code without a perfect direct reference
- A stale index — lagging behind a recent structural change — produces confident, specific, wrong answers that look identical to correct ones until checked
- This is a genuinely different risk than a wrong @ mention, which is your own visible, immediately fixable mistake
- Suspect the index specifically after a significant structural change (refactor, branch switch, merge), and trigger a manual reindex if your setup supports it
- On truly massive codebases, deliberately scoping work to a relevant subset (one service, one package) extends Lesson 4's precision principle to a scale where it stops being optional

---

## ➡️ Next Lesson

**Lesson 12 — Multi-Model Selection Strategy**

*"This lesson was about finding the right code. Lesson 12 is about choosing the right model to work with it — a real decision with both quality and cost consequences, extending Lesson 9's premium-request economics into a choice made before a single request is even sent."*
