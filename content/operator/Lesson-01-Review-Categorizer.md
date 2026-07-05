# MastermindAI — Applied AI Operator
## Phase 2: Solo AI Systems — Lesson 1
### "The Review Categorizer — Turning 500 Messy Opinions Into One Clear Finding"

---

## 🎯 Goal

By the end of this lesson you'll be able to take a real business's raw, unstructured customer feedback and turn it into a specific, defensible finding — not a summary, a decision input, produced through a system with a fixed output structure, a real verification gate, and a recovery step when that gate fails. The core idea: this is the lowest-cost, highest-margin, most immediately useful AI skill that exists for a solo operator, and it's the correct first system to build for exactly that reason. Every other lesson in this track builds on the same underlying move — structure from chaos, verified before delivered, with a real fix path when verification finds a problem.

---

## 📖 Lesson Text

**A business owner has 500 reviews. They know, vaguely, that "some people complain about wait times." They don't know that 23% of their negative reviews specifically mention Saturday afternoons, or that a competitor's name shows up in 12 reviews as a comparison point. That gap — between a vague feeling and a specific finding — is worth real money, and closing it takes about ten minutes with the right approach. But "the right approach" means something specific here, not just "ask an AI to categorize this." It means a fixed output structure, a firm rule for what a percentage actually means, and a real check that either passes or triggers a fix — not a vague sense that it probably went fine.**

---

**Why this is the right first system, not just an easy one**

It would be tempting to start this track with something more impressive — a chatbot, an automation. This case comes first on purpose: it requires no automation chain, no hosting, no ongoing infrastructure. It runs entirely inside a spreadsheet and a chat window. If something goes wrong, nothing breaks downstream — there's no pipeline to debug. That makes it the correct place to build the habits every later system in this track depends on: a fixed output format, a defensible counting rule, and verify-before-deliver with a real recovery step — not just the discipline itself, but the specific mechanics of it, since a discipline without mechanics is just an intention.

---

**The exact stack — nothing you don't already have**

Google Sheets or Airtable for the raw data. Claude or ChatGPT for categorization — called directly in chat, or through the Sheets/Docs extension if your tool supports it. No automation layer, no separate database, no hosting. This is the one system in the entire track buildable inside a single chat conversation plus a spreadsheet tab.

---

**The actual workflow**

**Step 1 — Get the raw reviews.** Public Google or Yelp reviews for a real business, or a client's own exported review data. Paste them into one column of a spreadsheet, one review per row, each with a row number or ID.

**Step 2 — Define the categories that actually matter for this business, as a fixed, closed list.** Not generic categories, and not an open-ended instruction to "pick appropriate categories" — a specific, named list of 4–6 categories, decided once, before categorization starts. For a restaurant: wait time, food quality, staff friendliness, pricing, cleanliness. For a repair shop: turnaround time, communication, pricing, quality of work. This list is fixed for the entire run — the AI is never asked to invent a new category mid-batch, because that's exactly what produces two runs of the "same" categorization that don't actually match.

**Step 3 — Specify the exact output structure before running anything.** This is the step most lessons like this skip, and it's the actual foundation everything else sits on. Every categorized row must come back in the same fixed structure:

*Review ID | Primary Category (from the fixed list only) | Secondary Category (from the fixed list, or "none") | Sentiment (Positive / Negative / Mixed / Neutral — fixed list, nothing else) | Uncertain (Yes/No)*

Nothing free-text. Nothing outside these five fields. If the AI wants to categorize a review as something not on the fixed list, that's what the "Uncertain: Yes" flag is for — it gets surfaced for human review, not silently invented as a new category.

**Step 4 — Define the counting rule before you calculate a single percentage.** A review mentioning both wait time and cold food is a real, common case — and without a rule decided in advance, one person counts it once toward wait time, another counts it toward both, and you get two different "truths" from the same data. The rule for this system: a review counts toward a category's percentage if that category appears as **either** its Primary or Secondary tag. Every time a percentage gets reported, state which counting rule was used — "23% of negative reviews (primary or secondary tag) mention wait time" — so the number is checkable, not just asserted.

**Step 5 — Run the categorization against the fixed schema, then verify against a real gate, not a vague check.**

---

**The failure map — how this specifically breaks**

Three real, specific ways this goes wrong, none of them hypothetical:

**Sarcasm and mixed sentiment.** "Great, if you enjoy waiting an hour" reads as positive on a simple keyword scan — the word "great" is right there. A categorizer that isn't explicitly warned about this will misfile a meaningful share of exactly the reviews you most need to catch.

**Category drift across a large batch.** Without the fixed schema from Step 3, the AI's working definition of "service speed" can quietly shift by review 300 versus review 30. The fixed, closed category list is what directly prevents this — drift becomes far harder when there's no room to invent a new label mid-batch.

**Silent skipping.** Some rows get left uncategorized with no visible error — the output looks complete because nothing announces the gap. This is exactly why every row in the output needs a Review ID that maps back to the input: a missing ID in the output is now a checkable, structural gap, not something you have to notice by eye.

---

**The verification gate — a real pass/fail rule, not a vague spot-check**

Check a minimum of 20 rows, or 10% of the batch, whichever is larger — 10% of a small 50-review batch is only 5 rows, too small a sample to reliably catch drift. Compare each checked row's categorization against the actual review text.

**The threshold: if more than 1 error appears in every 20 rows checked (a 5% error rate), do not deliver.** A 5%-plus error rate in your sample is a signal the same error pattern likely exists across the unchecked majority of the batch — not just in the specific rows you happened to check.

**What happens when the threshold is breached — the recovery loop, not just detection.** This is the same Execution Loop and Correction Loop discipline from Foundations, applied here directly: don't just manually fix the specific wrong rows you found. That treats the symptom, not the cause, and the same error is still sitting undetected in the other 90% of the batch. Instead: **diagnose** why the error happened (a category definition was ambiguous for a specific kind of review, sarcasm wasn't handled, whatever the pattern actually is), **make a targeted fix** to the category definitions or instructions based on that specific diagnosis, **rerun the full batch** against the corrected instructions — not just the rows that failed — and **reverify** against the same 20-row/10% threshold before delivering. A batch doesn't get delivered until it passes this gate clean, not until you've patched enough individual rows to feel comfortable.

---

**From categorized data to an actual finding**

Categorizing isn't the deliverable. The deliverable is a specific finding a business owner can act on, with its counting rule stated. "Customers mention wait times" is not a finding. "23% of your negative reviews (primary or secondary tag) specifically mention Saturday afternoon wait times, and none of your weekday negative reviews mention wait times at all" is a finding — specific, checkable against the source data with a known rule, and pointed at a decision.

---

**The economics, made honest**

Client price: $200–500 for a one-time report, or $150/month if the business wants this run on an ongoing basis. Model API cost to deliver: near zero — a handful of AI calls with no hosting or infrastructure. **But API cost is not the real cost of this business, and treating it as the cost is how a high-margin system quietly stops being one.** The actual variable cost is your own time: working with the client to define the right fixed category list in Step 2 (a real back-and-forth, not a five-minute guess), and any rework triggered when the recovery loop above catches a real error before delivery. A report that requires two rounds of category refinement with the client, or one full recovery-loop rerun, has a real labor cost that a first-time operator will systematically undercount if they're only looking at the API bill. Price for your time in category definition and potential rework, not just for the AI calls.

---

## 🎙️ Audio Script

*"A business owner has 500 reviews. They know, vaguely, that some people complain about wait times. They don't know that 23 percent of their negative reviews specifically mention Saturday afternoons. That gap is worth real money — but closing it means something specific, not just asking an AI to categorize things. It means a fixed output structure, a firm counting rule, and a real check that either passes or triggers a fix.*

*This comes first in the track on purpose. No automation chain, no hosting, nothing running unattended. If something goes wrong, nothing breaks downstream. That makes it the right place to build not just the verification habit, but the actual mechanics of it — because a discipline without mechanics is just an intention.*

*Five steps. Raw reviews in, one per row with an ID. A fixed, closed list of categories, decided once before anything runs — never invented mid-batch. A specified output structure: Review ID, Primary Category, Secondary Category, Sentiment, and an Uncertain flag — nothing free-text, nothing outside five fixed fields. A counting rule decided in advance — a review with two tags counts toward both, stated explicitly every time a percentage is reported. And only then, categorization against that fixed schema.*

*Three failure modes. Sarcasm read as positive on a keyword scan. Category drift, which the fixed closed list directly prevents by removing the room to invent new labels mid-batch. And silent skipping — caught now because every output row has to map back to an ID, making a missing row a structural gap, not something you have to notice by eye.*

*The verification gate: check at least 20 rows or 10 percent, whichever is larger. If more than 1 error shows up in every 20 checked — a 5 percent rate — don't deliver. That's a signal the same pattern exists in the unchecked majority.*

*And when that threshold is breached: this is the Execution Loop and Correction Loop from Foundations, applied here directly. Don't just patch the specific wrong rows — diagnose why the error happened, make a targeted fix to the category definitions, rerun the full batch against the fix, and reverify against the same threshold before delivering. Detection without a fix step doesn't close anything.*

*The economics, made honest: API cost is near zero, but API cost is not the real cost of this business. Your own time — defining categories with the client, any rework from the recovery loop — is the actual variable cost, and a first-time operator will undercount it if they're only looking at the API bill."*

---

## 🖥️ Visual Guide

**Screen 1:** A business owner's vague mental model ("some people complain about wait times") next to the specific, rule-stated finding this lesson produces — the actual gap this system closes.

**Screen 2:** The exact stack — Sheets/Airtable + Claude/ChatGPT — genuinely minimal, no automation layer, no hosting.

**Screen 3:** The fixed output schema — five columns, closed value lists, nothing free-text — shown as a literal table structure, not a description.

**Screen 4:** The counting rule illustrated with a real two-tag review, showing exactly how it's counted and why that rule has to be stated every time a percentage is reported.

**Screen 5:** The verification gate as a real decision point — 20 rows checked, error count compared against the 5% threshold, pass or fail, no in-between.

**Screen 6:** The recovery loop when the gate fails — diagnose, targeted fix, full rerun, reverify — shown as a loop with an arrow back to the gate, not a dead end.

**Screen 7:** *"API cost is not the real cost."* Pause. *"Your time is — price for it."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Get real reviews.** Find a real local business with 50+ public reviews, or use your own MastermindAI course reviews if available. Paste them into a spreadsheet, one per row, each with an ID.

**Part 2 — Define a fixed, closed category list.** 4–6 categories specific to this business, decided once, written down before you run anything.

**Part 3 — Specify the exact output structure and counting rule before running the categorization.** Write out the five-field schema and the "primary or secondary counts" rule for yourself, in writing, before you send a single prompt.

**Part 4 — Run the categorization, then check it against the real gate.** Check at least 20 rows or 10% of your batch, whichever is larger, against the original review text. Count the errors.

**Part 5 — The Decision Moment:** If your error rate is above 5% (more than 1 in 20), do not deliver. Diagnose the specific pattern behind the errors, make a targeted fix to your category definitions or instructions, rerun the full batch, and recheck against the same threshold — this is the actual exercise, not an optional extension. If your error rate is clean on the first pass, don't take that as automatic success: check a second sample of 20 different rows before concluding the batch is genuinely clean. A single clean sample on real data is a reason to check again, not a reason to stop checking.

---

## ✅ Quiz

**Question 1:** Why does this lesson specify a fixed, closed list of categories rather than letting the AI choose appropriate categories as it goes?

- A) An open-ended instruction lets the AI invent slightly different category labels or new categories mid-batch, which breaks reliable aggregation — two runs of "the same" categorization won't actually match, and percentages calculated from drifting labels aren't defensible ✅
- B) AI tools are technically incapable of generating category names that don't already exist in their training data
- C) Closed lists are required specifically for restaurant reviews, but open lists work fine for other business types
- D) Closed lists process faster than open-ended categorization, reducing API costs

**Question 2:** A review says "the food was cold and it took forever to arrive." Under this lesson's counting rule, how should this review be counted when calculating category percentages?

- A) It should be excluded from all percentage calculations since it mentions two categories
- B) It should only count toward whichever category is mentioned first in the review text
- C) It counts toward both categories it's tagged with (as Primary or Secondary) — the rule established in this lesson is that a review counts toward a category's percentage if that category appears as either its Primary or Secondary tag, and this rule must be stated explicitly whenever a percentage is reported ✅
- D) The reviewer should manually decide which single category matters most, overriding the AI's tagging

**Question 3:** What specifically happens when the verification gate finds an error rate above 5% (more than 1 error in 20 checked rows)?

- A) The specific rows found to be wrong get manually corrected, and the batch is delivered as-is
- B) The entire project is abandoned and a different business's reviews are used instead
- C) The client is charged an additional fee to cover the cost of finding the errors
- D) The batch is diagnosed for the specific pattern causing the errors, a targeted fix is made to the category definitions or instructions, the full batch is rerun against that fix, and the result is rechecked against the same threshold before delivery — not just patching the found errors, since the same pattern likely exists undetected elsewhere in the batch ✅

**Question 4:** Why does this lesson connect its recovery process to "the Execution Loop and Correction Loop from Foundations" rather than presenting it as new, unrelated content?

- A) Because Foundations and this lesson were written by different instructors and need to be reconciled
- B) Because the underlying skill is genuinely the same one already taught — diagnose the specific cause rather than guess, make a targeted fix, rerun, and reverify — and this lesson is applying that existing skill to a new context rather than teaching a new one, which is the core design of this entire track ✅
- C) Because the Correction Loop is a mandatory prerequisite that must be re-certified before every new lesson
- D) This connection is only relevant for students who scored perfectly on the original Foundations quiz

**Question 5:** Why does the lesson state that "API cost is not the real cost of this business"?

- A) Because the actual variable cost driver is the operator's own time — defining the right category list with the client and any rework triggered by the recovery loop — and a first-time operator who only looks at the near-zero API bill will systematically undercount the real cost of delivering this service ✅
- B) Because AI API providers frequently change their pricing without notice, making cost estimates unreliable
- C) Because API costs are always fully covered by the client separately from the quoted price
- D) Because this system requires expensive hosting infrastructure that isn't mentioned elsewhere in the lesson

**Question 6:** Why does every output row need a Review ID that maps back to the original input, according to this lesson's approach to the "silent skipping" failure mode?

- A) Review IDs are required by data privacy regulations for any AI-processed customer feedback
- B) IDs are only necessary when processing batches larger than 500 reviews
- C) Without an ID mapping every output row back to its source, a skipped row produces no visible signal — the output just looks complete; with IDs in place, a missing ID becomes a checkable, structural gap that can be caught systematically rather than relying on someone happening to notice it ✅
- D) The ID field is used exclusively for billing purposes, unrelated to error detection

**Question 7:** What is the core mindset this lesson teaches, updated from its original version?

- A) AI categorization tools should be avoided for client work until they achieve perfect accuracy
- B) Client pricing should be based solely on the number of reviews processed, regardless of category complexity
- C) This system is too operationally complex to be viable as a genuine first offering for a solo operator
- D) A trustworthy system needs more than good intentions about verification — it needs a fixed output structure that makes results checkable, a counting rule decided in advance so two people compute the same answer, a real pass/fail threshold instead of a vague check, and a genuine recovery loop that fixes the cause of an error rather than just patching what was found; detection without a fix step doesn't actually close anything ✅

---

## 🔑 Key Takeaways

- The gap this system closes: a vague impression versus a specific, checkable finding with a number, a direction, and a stated counting rule
- A fixed, closed category list — decided once before running anything — is what actually prevents category drift, not just careful prompting
- The required output schema: Review ID, Primary Category, Secondary Category, Sentiment, Uncertain flag — five fixed fields, nothing free-text
- The counting rule must be decided in advance and stated with every reported percentage, or two people will compute two different "truths" from the same data
- The verification gate is a real threshold, not a vague spot-check: 20 rows or 10% (whichever is larger), 5% error rate as the pass/fail line
- Failing the gate triggers a real recovery loop — diagnose, targeted fix, full rerun, reverify — the same Execution/Correction Loop discipline from Foundations, not just manual patching of the specific errors found
- API cost is not the real cost of this business — the operator's own time in category definition and rework is, and undercounting it is how a high-margin system quietly stops being one

---

## ➡️ Next Lesson

**Phase 2, Lesson 2 — The Document Comparison Assistant**

*"The Review Categorizer built the full discipline this track runs on: fixed structure, defensible rules, a real gate, and a genuine recovery loop when that gate fails — not just verification as an idea, but verification with actual mechanics. Lesson 2 applies that same complete discipline to a higher-stakes case: comparing vendor proposals, quotes, and contracts, where a single wrong number in a client-facing deliverable does real, immediate damage."*
