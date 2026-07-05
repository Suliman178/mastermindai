# MastermindAI — Claude Course
## Module 4 — Lesson 26
### "Spreadsheets With Claude — Real Formulas, Not Just Numbers"

---

## 🎯 Goal
The student finishes this lesson understanding what makes a spreadsheet genuinely USEFUL — FORMULAS that calculate and update, not just numbers arranged in a grid — and how to direct Claude to produce spreadsheets that work the way a real spreadsheet should: values that recalculate when inputs change, structure that supports actual use, not just a one-time snapshot of numbers. This connects to Lesson 16's tracker concepts but addresses spreadsheets as their own genuine FILE TYPE, with their own considerations.

---

## 📖 Lesson Text

---

**A spreadsheet FILE (.xlsx) with numbers in cells LOOKS like a spreadsheet — but the actual VALUE of a spreadsheet, for most real uses, comes from FORMULAS: cells that CALCULATE based on OTHER cells, so that changing an input updates everything that depends on it. A spreadsheet that's just "numbers in a grid, calculated once and pasted in" is closer to a TABLE than a genuinely useful spreadsheet.**

**This lesson is about getting the SECOND kind — something that works the way spreadsheets are supposed to.**

---

**Part 1 — Formulas vs. Static Numbers: Why It Matters**

**The core distinction: a STATIC number is a SNAPSHOT — correct at the moment it was calculated, but it doesn't UPDATE if the inputs change. A FORMULA recalculates automatically — change an input, and everything depending on it updates.**

**How to use Claude:**

*When asking for a spreadsheet — be explicit if you want FORMULAS, not just calculated results: "I want this to use FORMULAS, so if I change [an input], [dependent values] update automatically — not just the final numbers as of now." This matters most when the spreadsheet will be USED ONGOING (you'll change inputs later) — versus a one-time calculation where static numbers might genuinely be fine.*

---

**Part 2 — Structure That Supports Real Use: Inputs, Calculations, Outputs**

**A spreadsheet that's genuinely usable often has a clear STRUCTURE: an area for INPUTS (things you'll change), an area for CALCULATIONS (formulas referencing those inputs), and an area for OUTPUTS/SUMMARY (the results you care about). This connects to Lesson 16's tracker concepts — but for spreadsheets, this structure is often more EXPLICIT, since spreadsheets are inherently grid-based.**

**How to use Claude:**

*"I want [these inputs] to be clearly separate/editable, [these calculations] to reference them via formulas, and [this summary/output] to update based on those calculations." Describing this STRUCTURE (connecting to Lesson 19's Part 2 — structure matters more at scale) helps Claude build something where it's CLEAR what to change (inputs) versus what updates automatically (everything downstream).*

---

**Part 3 — Checking Formulas: Verification, Not Just Trust**

**An honest, important point: formulas can be WRONG — a formula that LOOKS right (correct syntax, references the right-seeming cells) can still produce an incorrect RESULT if the underlying LOGIC has an issue. This connects to Lesson 1's broader honesty about confident-but-incorrect outputs, applied to formulas specifically.**

**How to use Claude:**

*After receiving a spreadsheet with formulas — CHECK at least a few KEY RESULTS against what you'd EXPECT (a rough mental calculation, or a known correct value for at least one case). "Does [this result] match what I'd expect for [this input]?" If something seems off — "this formula for [X] gives [result], but I'd expect [different result] — can you check the formula's logic?" This connects to Lesson 20's "describe what happens vs. what's expected" — applied to formula verification specifically.*

---

**Part 4 — Iterating on Spreadsheets: Structure Changes vs. Formula Changes**

**Connecting to Lesson 20's refinement-vs-redesign distinction — for spreadsheets specifically: a FORMULA ADJUSTMENT (a calculation should work differently) is often a targeted REFINEMENT. A STRUCTURE CHANGE (reorganizing what's an input vs. calculated, adding a new section that other things should reference) is closer to a REDESIGN — and might affect MULTIPLE formulas that reference the changed area.**

**How to use Claude:**

*"I want to change [a formula's logic]" (refinement) is different from "I want to reorganize [the structure] — [what's an input/calculated/output should change]" (closer to redesign, which might require updating multiple formulas that reference the reorganized area). Being clear about WHICH kind of change you're asking for helps Claude address it at the right LEVEL — connecting directly to Lesson 20's Part 3.*

---

**Part 5 — When Spreadsheets Connect to Lesson 16's Trackers**

**A natural connection: Lesson 16 covered a BUDGET TRACKER as an Artifact. The SAME underlying need — tracking entries, categories, summaries — could ALSO be a SPREADSHEET FILE, with different trade-offs: a spreadsheet FILE can be opened in spreadsheet software directly (Lesson 21's "destination" question — if the destination is "a spreadsheet program I already use," a file might fit better than an Artifact); an ARTIFACT might offer more CUSTOM interactivity (Lesson 15-17) than a standard spreadsheet would.**

**How to use Claude — choosing between them:**

*Ask Lesson 21's question: "where does this need to live/be used?" If the answer is "within a spreadsheet program I already use, alongside other spreadsheets" — a spreadsheet FILE (this lesson) fits. If the answer is "as an interactive tool, possibly with custom views/visualizations beyond a standard spreadsheet" — an ARTIFACT (Lesson 16-17) might fit better. Both are legitimate; the DESTINATION determines which.**

---

**The mindset that makes this lesson genuinely valuable — for everyone:**

**For beginners — Part 1's formula-vs-static distinction might be the single most important thing in this lesson: many people don't realize this is something to SPECIFY, and end up with spreadsheets that look right but don't BEHAVE like spreadsheets (don't update when inputs change).**

**For professionals who work with spreadsheets regularly — Part 3's verification point is genuinely important: spreadsheets are often used for things with real STAKES (budgets, projections, calculations that inform decisions), and "the formula looks right" isn't the same as "the formula IS right" — a quick sanity-check against expected values is cheap insurance.**

**And for everyone — Part 5's connection back to Lesson 16 reinforces a theme from this course: the SAME underlying need (tracking, calculating, summarizing) can be served by DIFFERENT FORMATS (Artifact vs. spreadsheet file), and choosing well depends on the DESTINATION (Lesson 21) — not on one format being universally "better."**

---

## 🎙️ Audio Script

*"A spreadsheet file with numbers in cells LOOKS like a spreadsheet — but the actual value comes from FORMULAS: cells that calculate based on other cells, so changing an input updates everything that depends on it. A spreadsheet that's just numbers calculated once and pasted in is closer to a table. This lesson is about getting the genuinely useful kind.*

*Part 1 — formulas versus static numbers, why it matters. A static number is a snapshot — correct at the moment, but doesn't update if inputs change. A formula recalculates automatically. Be explicit if you want formulas, not just calculated results — this matters most when the spreadsheet will be used ongoing.*

*Part 2 — structure that supports real use, inputs, calculations, outputs. A genuinely usable spreadsheet often has clear structure — an area for inputs you'll change, calculations that reference them via formulas, and a summary that updates based on those calculations. Describing this structure helps Claude build something where it's clear what to change versus what updates automatically.*

*Part 3 — checking formulas, verification, not just trust. Formulas can be wrong — looking right isn't the same as being right. Connecting to Lesson 1's honesty about confident-but-incorrect outputs. Check at least a few key results against what you'd expect. If something seems off, describe the actual result versus the expected result — connecting to Lesson 20's debugging approach, applied to formulas.*

*Part 4 — iterating on spreadsheets, structure changes versus formula changes. Connecting to Lesson 20 — a formula adjustment is often a targeted refinement. A structure change — reorganizing inputs, calculations, outputs — is closer to a redesign, and might affect multiple formulas that reference the changed area. Being clear about which kind of change helps Claude address it at the right level.*

*Part 5 — when spreadsheets connect to Lesson 16's trackers. The same underlying need — tracking, categories, summaries — could be an Artifact OR a spreadsheet file, with different trade-offs. If the destination is a spreadsheet program you already use, a file fits. If it's an interactive tool with custom views, an Artifact might fit better. Both legitimate — the destination determines which.*

*For beginners — formula versus static might be the single most important thing here. For professionals — verification is cheap insurance for things with real stakes. And for everyone — the same need can be served by different formats, and choosing well depends on the destination, not on one format being universally better."*

---

## 🖥️ Visual Guide

**Screen 1:** A spreadsheet shown with STATIC numbers — changing an input does NOTHING to other cells — versus the SAME spreadsheet with FORMULAS — changing an input updates dependent cells automatically — illustrating Part 1.

---

**Screen 2:** A spreadsheet shown with three clearly separated areas — INPUTS (editable), CALCULATIONS (formulas), OUTPUTS/SUMMARY (results) — illustrating Part 2's structure.

---

**Screen 3:** A formula shown alongside an "expected value" check — a small mismatch flagged — with an arrow toward "check the formula's logic" — illustrating Part 3.

---

**Screen 4:** Two types of changes shown — "adjust this formula's logic" (refinement, one cell) versus "reorganize inputs/calculations/outputs" (redesign, multiple cells affected) — illustrating Part 4.

---

**Screen 5:** The SAME underlying need (tracking + categories + summary) shown branching into TWO formats — an Artifact (interactive, custom) and a Spreadsheet file (opens in spreadsheet software) — with "where does this need to live?" as the deciding question.

---

**Screen 6:** Final screen: *"Looking right isn't the same as being right."* Pause. *"A quick check against expected values is cheap insurance."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** When requesting a spreadsheet — explicitly ask for FORMULAS if you'll be changing inputs over time.

**Part 2:** Describe the INPUTS / CALCULATIONS / OUTPUTS structure for a spreadsheet you need.

**Part 3:** For a spreadsheet with formulas — check at least one result against what you'd expect manually.

**Part 4:** If you need a change — identify whether it's a FORMULA adjustment (refinement) or a STRUCTURE change (redesign).

**Part 5:** For a tracking-type need — apply Lesson 21's "where does this need to live?" to decide between a spreadsheet file and an Artifact.

---

## ✅ Quiz

**Question 1:**
What is the "core distinction" Part 1 draws between "a STATIC number" and "a FORMULA," and why does this matter "most when the spreadsheet will be USED ONGOING"?

- A) Static numbers and formulas are described as visually distinguishable but functionally identical
- B) A static number is a SNAPSHOT — correct at the moment calculated, but doesn't update if inputs change; a formula RECALCULATES automatically when referenced cells change; this matters most for ONGOING use because a spreadsheet where inputs will be CHANGED LATER needs those changes to propagate (formulas) — a one-time calculation (inputs won't change again) might genuinely be fine with static numbers, since there's no "later" for them to become outdated ✅
- C) Part 1 argues that static numbers are ALWAYS better than formulas, contradicting "real formulas, not just numbers" in the lesson title
- D) This distinction only applies to spreadsheets with more than 100 rows; smaller spreadsheets are described as exempt

---

**Question 2:**
How does Part 2's "INPUTS, CALCULATIONS, OUTPUTS" structure connect to Lesson 16's tracker concepts, while being "more EXPLICIT" for spreadsheets?

- A) Lesson 16 is described as having no relevance to spreadsheet structure, contradicting Part 2's explicit connection
- B) Lesson 16's tracker had a similar underlying structure (entries/categories → calculations → summary); Part 2 notes that for SPREADSHEETS specifically, this structure is often MORE EXPLICIT because spreadsheets are INHERENTLY GRID-BASED — the separation between "cells I edit" (inputs), "cells with formulas" (calculations), and "cells showing results" (outputs) can be made VISUALLY/STRUCTURALLY clear in a way that's a natural fit for the grid format, more so than it might be in other formats ✅
- C) Part 2 argues that spreadsheets should NEVER have any structure, contradicting "structure that supports real use"
- D) This connection only applies to spreadsheets used for budgets; other spreadsheet types are described as having no structural considerations

---

**Question 3:**
How does Part 3 connect "formulas can be WRONG" to "Lesson 1's broader honesty about confident-but-incorrect outputs"?

- A) Lesson 1 is described as unrelated to formulas, contradicting Part 3's explicit connection
- B) Lesson 1 established that confident-SOUNDING outputs aren't necessarily confident-CORRECT outputs — the same applies to formulas: a formula that LOOKS right (correct syntax, references the right-seeming cells) can still produce an INCORRECT RESULT if the underlying LOGIC has an issue; "looks right" (syntactically, superficially) and "is right" (produces correct results) are different standards, just as Lesson 1 distinguished confident PRESENTATION from actual CORRECTNESS ✅
- C) Part 3 argues that formulas are NEVER wrong, contradicting "formulas can be WRONG"
- D) This connection only applies to formulas using more than 5 functions; simple formulas are described as never having logic issues

---

**Question 4:**
What does Part 3 recommend for "verification," and how does this connect to "Lesson 20's 'describe what happens vs. what's expected'"?

- A) Part 3 recommends NEVER checking formula results, trusting them completely
- B) Part 3 recommends checking at least a few KEY RESULTS against what would be EXPECTED (a rough mental calculation, or a known-correct value for at least one case); if something seems off, describing "this formula gives [actual result], but I'd expect [different result]" applies Lesson 20's Part 1 framework (describing what HAPPENS versus what was EXPECTED) specifically to formula verification — giving Claude a concrete divergence to investigate, rather than a vague "this seems wrong" ✅
- C) This recommendation only applies to formulas calculating percentages; other formula types are described as exempt from verification
- D) Part 3 argues that verification should only happen if the spreadsheet has fewer than 3 formulas

---

**Question 5:**
How does Part 4 apply "Lesson 20's refinement-vs-redesign distinction" to spreadsheets, specifically regarding WHY a "STRUCTURE CHANGE" might be "closer to a REDESIGN"?

- A) Part 4 argues that ALL spreadsheet changes are refinements, with redesigns never applicable to spreadsheets
- B) A FORMULA ADJUSTMENT (a calculation should work differently) is a targeted REFINEMENT — affecting one formula's logic; a STRUCTURE CHANGE (reorganizing what's an input vs. calculated, adding a section other things should reference) is closer to a REDESIGN because it might affect MULTIPLE formulas that REFERENCE the reorganized area — similar to how Lesson 19's Part 4 described features needing to "share information," a structural reorganization in a spreadsheet has RIPPLE EFFECTS across cells that reference the changed structure, unlike a single formula's internal logic ✅
- C) This application means formula adjustments are ALWAYS more complex than structure changes, contradicting the "refinement vs. redesign" framing
- D) Part 4 argues that Lesson 20's distinction doesn't apply to spreadsheets, despite explicitly connecting to it

---

**Question 6:**
How does Part 5 frame the choice between "a spreadsheet FILE" and "an ARTIFACT" for "the SAME underlying need," using Lesson 21's "destination" question?

- A) Part 5 argues that spreadsheet files are ALWAYS better than Artifacts for tracking-type needs, contradicting "both are legitimate"
- B) The SAME underlying need (tracking entries, categories, summaries — as in Lesson 16) could be served by EITHER format, with different trade-offs: a spreadsheet FILE fits if the destination is "a spreadsheet program I already use, alongside other spreadsheets" (Lesson 21's destination question); an ARTIFACT might fit better if the destination is "an interactive tool with custom views/visualizations beyond a standard spreadsheet" — NEITHER is universally better; Lesson 21's "where does this need to live?" determines which fits a SPECIFIC situation ✅
- C) Part 5 argues that Artifacts and spreadsheet files are functionally IDENTICAL, making the choice arbitrary
- D) This framing only applies to budget-related needs; other tracking needs are described as always requiring spreadsheet files

---

**Question 7:**
How does this lesson's overall approach — distinguishing "formula vs. static" (Part 1), "structure types of changes" (Part 4), and "format choice" (Part 5) — reflect a CONSISTENT pattern from earlier in the course?

- A) These three distinctions are described as unrelated to each other and to earlier course content
- B) Each distinction follows a pattern established earlier: Part 1 (formula vs. static) extends Lesson 1's "looks right vs. is right" / explicit-specification themes; Part 4 (refinement vs. redesign) directly extends Lesson 20's iteration framework; Part 5 (Artifact vs. spreadsheet file) extends Lesson 21's destination-based decision framework; the lesson doesn't introduce NEW frameworks for spreadsheets — it APPLIES existing frameworks (from Lessons 1, 20, 21) to the SPECIFIC considerations that arise with spreadsheets, consistent with this course's broader pattern of building NEW lessons on PREVIOUSLY-ESTABLISHED principles ✅
- C) This lesson is described as the FIRST to introduce any frameworks, with no connection to prior lessons
- D) The lesson argues that spreadsheets require COMPLETELY DIFFERENT principles than anything covered previously, contradicting "consistent pattern"

---

## 🔑 Key Takeaways
- A static number is a snapshot that doesn't update; a formula recalculates when referenced cells change — be explicit about wanting formulas for spreadsheets that will be used ongoing
- A clear inputs/calculations/outputs structure — often more explicit in spreadsheets due to their grid-based nature — supports real use, making clear what to change vs. what updates automatically
- Formulas can look syntactically correct while producing wrong results — verification (checking key results against expected values) connects to Lesson 1's confident-vs-correct distinction
- When something seems off, describing the actual result vs. the expected result (Lesson 20) gives Claude a concrete divergence to investigate
- A formula adjustment is typically a targeted refinement; a structural reorganization is closer to a redesign, since it can ripple across multiple referencing formulas
- The same underlying need (tracking, categories, summaries) can be served by an Artifact or a spreadsheet file — Lesson 21's "where does this need to live?" determines which fits
- This lesson applies existing frameworks (Lessons 1, 20, 21) to spreadsheet-specific considerations, rather than introducing new ones — consistent with this course's building approach

---

## ➡️ Next Lesson
**Lesson 27 — Module 4, Lesson 4: Presentations With Claude — From Outline to Polished Slides**

*"You've now covered documents and spreadsheets. In Lesson 27 — we cover PRESENTATIONS: going from an outline or set of ideas to actual SLIDES — a real PowerPoint file. This connects to Lesson 21's presentation-specific note (content/structure vs. visual design layers) and Lesson 25's structure-first approach, applied to slides specifically — including how to think about what makes a slide deck actually work when PRESENTED, not just read."*
