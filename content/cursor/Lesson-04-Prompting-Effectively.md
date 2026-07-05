# MastermindAI — Cursor Mastery
## Module 1 — Lesson 4
### "Prompting Cursor Effectively — Pointing, Not Just Describing"

---

## 🎯 Goal

By the end of this lesson you'll know the one skill that separates a vague Cursor request from a precise one: pointing directly at the specific files that matter, rather than describing a change and hoping Cursor finds the relevant context on its own. The core idea: on a small project, a loose description usually works fine. On a real codebase, it starts failing in a specific, predictable way — and the fix isn't a better description, it's telling Cursor exactly where to look.

---

## 📖 Lesson Text

**"Fix the bug in the checkout flow" works fine on a ten-file project. On a real codebase with hundreds of files, that same sentence leaves Cursor guessing which files actually make up "the checkout flow" — and a guess, even a reasonable one, isn't the same as being told directly.**

---

**Why this gets harder as a codebase grows, not easier**

Cursor's regular mode works within a defined context window — by default, up to roughly 200,000 tokens, something like 15,000 lines of code. On a small project, that's enough to hold most of what's relevant without you doing anything special. On a larger one, it isn't — and a request that doesn't point at specific files leaves Cursor deciding what's relevant, which is a fundamentally different, less reliable situation than you deciding.

---

**The actual skill: @ mentions**

Cursor lets you reference a specific file, folder, or piece of documentation directly in a request using @ mentions — typing @ and the file or folder name pulls it directly into context, rather than leaving Cursor to search for it.

**Weak:** *"Fix the checkout bug."*

**Strong:** *"Fix the bug in @checkout.js — when a discount code is applied twice, the total doesn't recalculate correctly. See @cart-utils.js for the discount logic it depends on."*

The second version doesn't just describe the problem better — it removes the guessing step entirely. Cursor isn't searching a large codebase for what might be relevant. It's been told directly.

---

**When context genuinely exceeds what fits**

If a task genuinely requires more context than the default window holds — a large, cross-cutting refactor touching many interconnected files — that's when Max Mode becomes relevant, manually enabled for tasks that actually need it. This isn't the default setting to reach for on every request; it's specifically for the cases where a task's real scope exceeds what the standard window can hold, and using it by default on smaller tasks doesn't add precision, it adds unnecessary cost.

---

**Being specific about scope, not just content**

A precise Cursor request states both what should change and what shouldn't be touched — especially relevant once Composer or Agent Mode could reasonably interpret a request as touching more than you intended.

*"Update the pricing calculation in @pricing.js. Don't touch the display formatting in @pricing-display.js — that's a separate, deliberate task."*

This connects directly to Lesson 3's diff-reading discipline: a precise scope statement makes an unexpected touched file easier to catch, because you've already stated clearly what shouldn't have been touched in the first place.

---

**The difference between a Composer prompt and an Agent Mode prompt**

A Composer request benefits from precision about the specific, bounded change, since you'll review the diff before it's applied. An Agent Mode request, given its autonomous iteration, benefits additionally from framing that anticipates the steps it will likely need to take — mentioning relevant test files, expected verification steps, or known edge cases upfront, since Agent Mode is going to act on incomplete information rather than pause and ask.

---

## 🎙️ Audio Script

*"Fix the bug in the checkout flow works fine on a ten-file project. On a real codebase with hundreds of files, that same sentence leaves Cursor guessing which files actually make up the checkout flow.*

*Cursor's regular mode works within a defined context window — up to roughly 200,000 tokens by default. On a small project, that's enough without doing anything special. On a larger one, it isn't — and a request that doesn't point at specific files leaves Cursor deciding what's relevant, a fundamentally less reliable situation than deciding yourself.*

*The actual skill: @ mentions. Reference a specific file, folder, or document directly using @ and the name, pulling it directly into context rather than leaving Cursor to search. Fix the checkout bug is weak. Fix the bug in this specific file, here's the specific logic it depends on, removes the guessing step entirely.*

*If a task genuinely exceeds the default context window — a large, cross-cutting refactor — that's when Max Mode becomes relevant, manually enabled for tasks that actually need it. Not a default setting for every request; using it on smaller tasks adds cost without adding precision.*

*A precise request also states what shouldn't be touched, not just what should change — connecting directly to Lesson 3's diff-reading discipline, since a stated scope makes an unexpected touched file easier to catch.*

*Composer benefits from precision about a bounded change you'll review. Agent Mode, given its autonomous iteration, benefits additionally from framing that anticipates the steps it'll likely take — since it's going to act on incomplete information rather than pause and ask."*

---

## 🖥️ Visual Guide

**Screen 1:** A ten-file project versus a hundred-file codebase, with the same vague request working in one and failing in the other.

**Screen 2:** The context window shown as a real, finite space — small enough to matter on a large codebase, not infinite.

**Screen 3:** @ mention syntax, pulling a specific file directly into context — the weak and strong request examples side by side.

**Screen 4:** Max Mode flagged as an occasional tool for genuinely large tasks, not a default setting.

**Screen 5:** A scope statement naming what shouldn't be touched, connected directly back to Lesson 3's diff-reading habit.

**Screen 6:** A Composer prompt next to an Agent Mode prompt for a similar task — the additional anticipatory framing Agent Mode benefits from.

**Screen 7:** *"A guess, even a reasonable one, isn't the same as being told directly."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Pick a real task in a real or practice codebase** with more than a handful of files.

**Part 2 — Write the request twice**: once as a loose description, once using @ mentions to point directly at the relevant files.

**Part 3 — Run both** (or compare how each would realistically be interpreted) and note the difference in relevance and precision.

**Part 4 — Add an explicit scope statement** — what shouldn't be touched — to your @ mention version.

**Part 5 — The Decision Moment:** If you're working on a small project right now, this lesson might feel unnecessary — a loose description probably works fine at that scale. Name the specific point (roughly how many files, how much cross-file complexity) where you expect this habit would start actually mattering for your own work. That's worth knowing before you're on a codebase where guessing wrong is expensive.

---

## ✅ Quiz

**Question 1:** Why does the lesson argue that a loose description like "fix the checkout bug" becomes less reliable specifically as a codebase grows larger?

- A) Because larger codebases technically require a different AI model than smaller ones
- B) Because Cursor's context window is finite, and on a large codebase a request that doesn't point at specific files leaves Cursor deciding what's relevant on its own — a fundamentally less reliable situation than the request pointing directly at what matters, since Cursor's guess, however reasonable, isn't the same as being told ✅
- C) Because loose descriptions are technically incompatible with any codebase larger than 50 files
- D) Because larger codebases require Agent Mode exclusively, making Composer's context handling irrelevant

**Question 2:** What do @ mentions specifically accomplish that a well-written but file-unspecific description doesn't?

- A) They pull a specific file, folder, or document directly into context, removing the step where Cursor has to search a potentially large codebase to determine what's actually relevant — the description itself might be precise, but without pointing at the right files, Cursor's process still starts with a guess ✅
- B) They automatically fix any bugs present in the referenced file without further instruction
- C) They are required by Cursor's terms of service for any request involving more than one file
- D) They automatically enable Max Mode for the current request

**Question 3:** Why does the lesson describe Max Mode as something to enable "manually, for tasks that actually need it" rather than as a default setting?

- A) Because Max Mode is a paid feature unavailable on Cursor's free tier
- B) Because Max Mode only functions correctly when combined with Agent Mode specifically
- C) Because using an expanded context mode by default on tasks that don't actually require it adds unnecessary cost without adding precision — it's specifically useful when a task's real scope (like a large, cross-cutting refactor) genuinely exceeds what the standard context window can hold, not as a general-purpose setting ✅
- D) Because Max Mode technically disables the diff review step covered in Lesson 3

**Question 4:** How does stating what "shouldn't be touched" in a request connect to Lesson 3's diff-reading discipline?

- A) It doesn't connect; scope statements and diff-reading are unrelated skills covered separately
- B) This connection only applies to requests made through Agent Mode, not Composer
- C) Scope statements replace the need for diff review entirely, since Cursor will automatically enforce them
- D) A stated scope makes an unexpected touched file easier to catch when reviewing the diff, since there's now a clear, explicit statement of what should have been left alone — turning "did this touch something it shouldn't have" from a vague impression into a specific, checkable comparison ✅

**Question 5:** Why does the lesson recommend additional "anticipatory framing" for Agent Mode prompts specifically, beyond what a Composer prompt needs?

- A) Because Agent Mode technically requires a longer prompt length than Composer regardless of content
- B) Because Agent Mode is only capable of processing requests written in a specific technical format
- C) Because Agent Mode's autonomous iteration means it will act on incomplete information rather than pause and ask, unlike Composer, where the diff review step provides a natural checkpoint — mentioning relevant test files, expected verification steps, or known edge cases upfront gives Agent Mode more to work with before it starts acting independently ✅
- D) Because Composer prompts are always shorter than Agent Mode prompts by design

**Question 6:** What does the Exercise's final Decision Moment — identifying the point where this habit would start mattering for your own work — actually ask you to do?

- A) Honestly assess your own project's actual scale and complexity to recognize when a habit that might feel unnecessary now would become genuinely valuable — since the lesson's own opening example showed this exact technique working differently depending on project size ✅
- B) Calculate the exact token count of your current project's entire codebase
- C) Determine whether your project qualifies for Cursor's paid tier based on file count
- D) Decide whether to switch from Composer to Agent Mode as your primary tool

**Question 7:** What is the core mindset this lesson teaches?

- A) Every Cursor request should use Max Mode and extensive @ mentions regardless of project size, to ensure maximum precision at all times
- B) A precise request points directly at what matters — the specific files relevant to a task, and explicitly what shouldn't be touched — rather than relying on a well-written description alone to guide Cursor to the right context, which becomes increasingly unreliable as a codebase grows beyond what fits naturally within the context window ✅
- C) Loose, descriptive requests are always sufficient for any Cursor task, regardless of codebase size, as long as the description itself is well-written
- D) Context window limitations are a minor technical detail that doesn't meaningfully affect how requests should actually be written

---

## 🔑 Key Takeaways

- Cursor's context window is finite (roughly 200,000 tokens by default) — a loose description that works on a small project becomes unreliable on a larger one, where Cursor has to guess at relevance
- @ mentions pull specific files, folders, or documents directly into context, removing the guessing step a well-written but unspecific description still leaves in place
- Max Mode is for tasks that genuinely exceed the default context window, not a default setting — using it by default adds cost without adding precision
- Stating what shouldn't be touched connects directly to Lesson 3's diff-reading discipline, turning "did this touch something unexpected" into a specific, checkable comparison
- Agent Mode prompts benefit from additional anticipatory framing beyond Composer prompts, since autonomous iteration means acting on incomplete information rather than pausing to ask

---

## ➡️ Next Lesson

**Lesson 5 — Module 1 Capstone**

*"Decision rule, diff-reading discipline, and precise prompting — three separate lessons. Lesson 5 combines all three on one real task, the same integration test this course will use at the end of every module."*
