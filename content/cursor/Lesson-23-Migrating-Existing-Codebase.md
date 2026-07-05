# MastermindAI — Cursor Mastery
## Module 5 — Lesson 23
### "Migrating an Existing Codebase — Conventions Nobody Wrote Down"

---

## 🎯 Goal

By the end of this lesson you'll be able to bring Cursor into a codebase that already exists, with years of history and conventions nobody ever formally documented. The core idea: Lesson 13 taught encoding known conventions into `.cursorrules`. This lesson covers the step that has to happen first on an existing project — discovering what the tacit conventions actually are, since you can't encode a rule nobody ever wrote down and might not even be able to state out loud.

---

## 📖 Lesson Text

**A team has worked in the same codebase for three years. They have a consistent way of naming things, structuring error handling, organizing files — real, genuine conventions. None of it is written anywhere. It lives in memory, in habit, in what "looks right" to anyone who's been on the team long enough. Cursor, brought into this codebase fresh, has no way to know any of it exists until someone actually surfaces it.**

---

**Why this is the mirror image of Lesson 13**

Lesson 13 assumed conventions were already known — the team could state them, and the work was encoding them into a `.cursorrules` file so Cursor applied them automatically. On an existing, established codebase, that assumption often doesn't hold. The conventions are real and genuinely consistent, but nobody wrote them down, and asking a team to state them from memory usually produces an incomplete, partially-wrong list — not because anyone's being careless, but because tacit knowledge is exactly the kind of thing that's hard to fully articulate on request.

---

**The genuinely new risk: Cursor inferring the wrong pattern from inconsistent history**

A codebase with three years of history rarely has one clean convention — it has a dominant pattern, with real exceptions from before the convention solidified, experiments that didn't get cleaned up, code written under deadline pressure that cut a corner. If Cursor is simply pointed at the existing code and asked to infer conventions, it can just as easily learn from an exception as from the actual dominant pattern, especially if the exception happens to be more recent or more prominent in whatever context it's working from.

---

**The real skill: discovery before encoding**

**Sample deliberately, not just recently.** Look across genuinely representative parts of the codebase — not just the most recently touched files, which may reflect someone's individual style more than the team's actual convention.

**Distinguish the pattern from the exception.** When something inconsistent turns up, the real question is which one reflects genuine team convention and which one is the outlier — a judgment call that requires someone who actually knows the codebase's history, not something Cursor can determine on its own from the code alone.

**Confirm before encoding.** Once a real pattern is identified, confirm it with someone who has that institutional knowledge before writing it into `.cursorrules` — the same "verify before trusting" discipline this course has applied everywhere else, now applied to Cursor's own inference about what a team's convention actually is.

---

**Why this matters more than it might seem**

An incorrectly inferred convention, once encoded into `.cursorrules`, doesn't just produce one bad suggestion — it applies automatically to every future request, the same shared-resource risk Lesson 13 already named for a stale file, except here the file was never accurate in the first place rather than accurate-then-outdated. Getting the discovery step right the first time avoids building the exact problem Lesson 13 warned about, from day one.

---

## 🎙️ Audio Script

*"A team has worked in the same codebase for three years. Real, genuine conventions — naming, error handling, file structure. None of it written anywhere. It lives in memory, in habit. Cursor, brought in fresh, has no way to know any of it exists until someone surfaces it.*

*Lesson 13 assumed conventions were already known, and the work was encoding them. On an existing codebase, that assumption often doesn't hold — the conventions are real, but nobody wrote them down, and asking a team to state them from memory usually produces an incomplete list, not from carelessness, but because tacit knowledge is genuinely hard to fully articulate on request.*

*The genuinely new risk: a codebase with years of history rarely has one clean convention — a dominant pattern, with real exceptions from before it solidified, experiments never cleaned up, deadline-pressure shortcuts. If Cursor infers conventions directly from existing code, it can learn from an exception as easily as the actual dominant pattern.*

*The real skill: sample deliberately, not just recently — recent files may reflect individual style more than team convention. Distinguish the pattern from the exception — a judgment call requiring someone who actually knows the codebase's history. Confirm before encoding — the same verify-before-trusting discipline this course has applied everywhere, now aimed at Cursor's own inference about what a convention actually is.*

*An incorrectly inferred convention, once encoded, applies automatically to every future request — the same shared-resource risk from Lesson 13, except here the file was never accurate in the first place, rather than accurate then outdated. Getting discovery right the first time avoids building that exact problem from day one."*

---

## 🖥️ Visual Guide

**Screen 1:** Three years of tacit convention, entirely undocumented, living only in a team's shared habit and memory.

**Screen 2:** Lesson 13's "encode known conventions" next to this lesson's "discover unknown conventions first" — the mirror relationship.

**Screen 3:** A dominant pattern and a genuine exception, visually similar, requiring real institutional knowledge to tell apart.

**Screen 4:** Recent files (individual style) next to a deliberately broad sample (actual team convention).

**Screen 5:** A candidate convention confirmed with someone who has real institutional knowledge, before it's written into `.cursorrules`.

**Screen 6:** A wrongly-inferred convention applying automatically to every future request — the same shared-resource risk, present from day one instead of arriving later.

**Screen 7:** *"You can't encode a rule nobody ever wrote down and might not even be able to state out loud."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — In a real, established codebase**, identify one genuine convention (naming, error handling, structure) that isn't written down anywhere.

**Part 2 — Sample deliberately across the codebase**, not just recently touched files, looking for how consistent that convention actually is.

**Part 3 — Find at least one exception**, and determine honestly whether it's a real, deliberate variant or a genuine outlier that shouldn't be treated as the convention.

**Part 4 — Confirm your finding with someone who has real institutional knowledge** of the codebase, before writing anything into `.cursorrules`.

**Part 5 — The Decision Moment:** If you skipped Part 4 and encoded a convention based only on your own sampling, would you actually trust it? If the honest answer is no, that's the real reason this discovery process requires human confirmation, not just careful sampling on its own.

---

## ✅ Quiz

**Question 1:** Why is this lesson described as "the mirror image of Lesson 13"?

- A) Because both lessons cover identical content, just presented in a different order
- B) Because Lesson 13 assumed conventions were already known and the work was encoding them into `.cursorrules`; this lesson addresses the situation where that assumption doesn't hold — conventions are real but undocumented, requiring a discovery step before any encoding can happen at all ✅
- C) Because this lesson technically replaces the need for `.cursorrules` entirely on existing codebases
- D) Because this lesson only applies to codebases that have never used `.cursorrules` in any form

**Question 2:** Why does the lesson warn that Cursor "can just as easily learn from an exception as from the actual dominant pattern" when inferring conventions from existing code?

- A) Because a codebase with years of history rarely has one clean, consistent convention — it has a dominant pattern alongside real exceptions from before the convention solidified, unfinished experiments, or deadline-pressure shortcuts, and nothing about the code itself necessarily signals which one is genuinely representative ✅
- B) Because Cursor's inference process technically cannot distinguish between any two pieces of code regardless of context
- C) Because this risk only applies to codebases larger than a certain size
- D) Because Cursor always prioritizes the most recently written code as the authoritative convention, regardless of actual consistency

**Question 3:** Why does the lesson recommend sampling "deliberately, not just recently," when trying to discover a genuine team convention?

- A) Because recently touched files may reflect the individual style of whoever most recently worked on them, rather than the team's actual broader convention — a deliberate, representative sample across the codebase gives a more accurate picture of genuine consistency than a sample skewed toward whatever happens to be most recent ✅
- B) Because recently touched files are technically excluded from Cursor's indexing process
- C) Because deliberate sampling is required by `.cursorrules` file format specifications
- D) Because this recommendation only applies to codebases with more than five contributors

**Question 4:** Why does the lesson state that distinguishing a genuine convention from an exception "requires someone who actually knows the codebase's history," rather than something Cursor can determine on its own?

- A) Because Cursor is technically incapable of processing more than one file at a time during this analysis
- B) Because whether a specific inconsistency represents a deliberate outlier or the actual dominant pattern is a judgment call rooted in institutional knowledge — why a particular piece of code looks the way it does, what was intentional versus what was a shortcut under pressure — context that isn't fully recoverable from the code's current state alone ✅
- C) Because this distinction only matters for codebases using a monorepo structure
- D) Because Cursor technically requires explicit written documentation before analyzing any codebase whatsoever

**Question 5:** Why does the lesson describe an incorrectly inferred convention, once encoded into `.cursorrules`, as potentially worse than the stale-file risk already covered in Lesson 13?

- A) Because incorrectly inferred conventions are technically impossible to correct once encoded
- B) Because this risk only applies to codebases that have never previously used any form of team convention documentation
- C) Because Lesson 13's stale-file risk involved a convention that was accurate when written and became outdated over time; this lesson's risk involves a convention that was never actually accurate in the first place, meaning the file applies a wrong pattern automatically to every future request from the very moment it's created, rather than only after some period of genuine staleness ✅
- D) Because incorrectly inferred conventions specifically cause Cursor to stop functioning entirely

**Question 6:** What does the Exercise's final Decision Moment — asking whether you'd trust a convention encoded without human confirmation — actually test?

- A) Whether the specific codebase used for the exercise happened to have any genuine undocumented conventions at all
- B) Whether Cursor's own confidence score for the inferred convention exceeded a specific numerical threshold
- C) Whether the discovery process actually requires the human confirmation step the lesson recommends, or whether careful sampling alone would have been sufficient — testing the lesson's own claim honestly by checking if skipping the confirmation step would genuinely feel trustworthy in practice ✅
- D) Whether the exercise was completed within a specific time limit

**Question 7:** What is the core mindset this lesson teaches?

- A) Existing codebases should always be rewritten from scratch rather than having Cursor integrated into their existing structure and conventions
- B) `.cursorrules` files should never be used on any codebase with more than one year of existing history
- C) Cursor's automatic inference from existing code is always sufficient for discovering a codebase's genuine conventions, without requiring any additional human verification step
- D) On an existing codebase, genuine conventions often exist without ever having been written down, and discovering them accurately requires deliberate, representative sampling plus human confirmation from someone with real institutional knowledge — since an incorrectly inferred convention, once encoded, applies a wrong pattern automatically from the very start, which is a more severe version of the shared-resource risk Lesson 13 already named for conventions that were merely allowed to go stale ✅

---

## 🔑 Key Takeaways

- Lesson 13 assumed known conventions ready to encode; this lesson covers the discovery step required first on an existing codebase with real, tacit, undocumented conventions
- A codebase with real history rarely has one clean pattern — Cursor can learn from an exception as easily as the genuine dominant convention
- Deliberate, representative sampling beats sampling skewed toward recently touched files, which may reflect individual style rather than team convention
- Distinguishing a genuine convention from an exception requires institutional knowledge Cursor doesn't have access to on its own
- An incorrectly inferred convention, once encoded, is arguably worse than Lesson 13's stale-file risk — it's wrong from the moment it's created, not just after some period of drift
- Confirm any discovered convention with someone who has real institutional knowledge before encoding it, closing the loop this discovery process depends on

---

## ➡️ Next Lesson

**Lesson 24 — Advanced Workflow Patterns for Multi-Session Projects**

*"This lesson covered bringing Cursor into an existing codebase's history. Lesson 24 covers something that develops over your own history — a project spanning weeks or months, where the risk isn't Cursor's memory failing, but your own memory of decisions made three weeks ago quietly going stale."*
