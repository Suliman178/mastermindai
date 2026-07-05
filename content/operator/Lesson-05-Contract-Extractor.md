# MastermindAI — Applied AI Operator
## Phase 3: Business Workflow Systems — Lesson 5
### "The Contract Extractor — Catching What Was Never There"

---

## 🎯 Goal

By the end of this lesson you'll be able to extract key terms from a real contract with a verification approach that catches two genuinely different kinds of failure: a wrong value, and a clause that never made it into the output at all. The core idea: Lesson 2 taught you to verify every extracted value. This lesson adds something Lesson 2 couldn't catch — you can't verify the accuracy of something that was never extracted in the first place.

---

## 📖 Lesson Text

**A lease has an auto-renewal clause. The extraction tool doesn't ask about auto-renewal specifically, so it never appears in the output. Every field that WAS extracted is perfectly accurate. The client still signs a lease believing it expires when the term ends, because the one clause that mattered most was never even looked for.**

---

**Why this comes after the CRM Updater, not before it**

This case is small-batch and single-run, closer in shape to Lesson 2 than to Lesson 4's continuous system. But it introduces a failure mode Lesson 4 already gave you the concept for: **you cannot catch an absence by reviewing what exists.** Lesson 4's daily reconciliation check existed because a broken pipeline produces no output at all, and no amount of reviewing existing summaries catches a summary that was never generated. This case has the exact same structural problem, just in a document instead of a pipeline — and teaching it right after Lesson 4 means that principle is already available to build on, not introduced from scratch a second time.

---

**The exact stack**

Claude or ChatGPT, with document upload and strong long-context extraction → output into Airtable or a Sheets template, since a chat response alone isn't a deliverable a client can actually use.

---

**The fixed output structure**

One row per extracted field or clause: *Field Name | Extracted Value | Source Page/Section | Verified (Y/N)*. This is deliberately close to Lesson 2's structure — same underlying mechanism, a genuine and correct reuse rather than something that needed reinventing.

---

**The failure map**

**A missed clause.** The single most dangerous failure in this case, and structurally different from anything in Lessons 1 through 4: an omission, not an error. A termination-notice window or auto-renewal clause that simply never gets extracted, because nothing prompted the tool to look for it. A perfectly accurate extraction of everything that WAS pulled tells you nothing about what wasn't.

**A hallucinated field.** Confident extraction of a term that doesn't actually exist in the document — the same Truth-check discipline from Lesson 3, now applied to extracted fields instead of generated claims.

**Version confusion.** Extracting from an outdated draft when multiple versions of a document exist — genuinely new to this case, since none of Lessons 1 through 4 had a "which version of the source" problem.

---

**The verification gate — two layers, because accuracy and completeness are different questions**

**Layer 1 — Accuracy check, 100%.** Same reasoning as Lesson 2: a single document with a handful of extracted fields is small enough to verify completely. Every extracted value gets checked against its cited source page. Zero tolerance, same as Lesson 2.

**Layer 2 — Completeness check, and this is genuinely new.** Accuracy checking only ever confirms whether what WAS extracted is correct — it structurally cannot catch what was never extracted at all. The completeness check is a separate pass: scan the actual source document for standard clause types (renewal, termination, liability, payment terms, indemnification) and confirm each one is either represented in the output or genuinely absent from the document itself. A clause type present in the document but missing from the output is now a visible, structural gap — not something that has to be noticed by comparing two lists in your head.

---

**Recovery**

**If completeness check finds a missed clause type:** the recovery target is the extraction prompt, not the individual document — expand it to explicitly ask about the missed category ("also extract: renewal terms, if present"), rerun extraction, and rerun the completeness check again before delivery.

**If accuracy check finds a wrong value:** correct that specific field against the source directly, and re-verify the full extraction again — the same "one error resets confidence in the whole pass" discipline from Lesson 2.

---

**The economics, with the same honesty as every prior case**

Client price: $150–400 per document (one-time), or $1,000+/month retainer for a small law firm or property manager processing multiple documents monthly. Cost: $1–5 per document in API calls — the real cost driver is verification time, and now specifically **completeness-check time**, which is new to this case and shouldn't be priced as if it were free just because it doesn't show up on an API bill.

---

## 🎙️ Audio Script

*"A lease has an auto-renewal clause. The extraction tool doesn't ask about auto-renewal specifically, so it never appears in the output. Every field that was extracted is perfectly accurate. The client still signs a lease believing it expires when the term ends, because the one clause that mattered most was never even looked for.*

*This case comes after the CRM Updater on purpose. It's small-batch, closer in shape to Lesson 2 — but it introduces a failure Lesson 4 already gave you the concept for. You cannot catch an absence by reviewing what exists. Lesson 4's daily check existed because a broken pipeline produces no output at all. This case has the same structural problem, in a document instead of a pipeline.*

*The stack: Claude or ChatGPT with document upload, output into Airtable or Sheets. The structure is deliberately close to Lesson 2's — same underlying mechanism, genuine reuse.*

*Three failure modes. A missed clause — an omission, not an error, structurally different from anything before this lesson. A hallucinated field — the same Truth check from Lesson 3, applied to extraction instead of generation. And version confusion — genuinely new, which draft was this actually extracted from.*

*The verification gate has two layers because accuracy and completeness are different questions. Layer one: 100 percent accuracy check, same zero-tolerance reasoning as Lesson 2. Layer two, genuinely new: a completeness check, scanning the actual source for standard clause types and confirming each one is either in the output or genuinely absent from the document — because accuracy checking can never catch what was never extracted in the first place.*

*Recovery for a missed clause targets the prompt, not the document — expand it, rerun extraction, rerun completeness. Recovery for a wrong value corrects that field and re-verifies the whole extraction again.*

*The real cost here isn't the API bill — it's verification time, and now completeness-check time specifically, which is new to this case and easy to underprice if you're only looking at the near-zero compute cost."*

---

## 🖥️ Visual Guide

**Screen 1:** A lease's auto-renewal clause, silently absent from an otherwise perfectly accurate extraction — the actual danger this lesson addresses.

**Screen 2:** Lesson 4's "can't catch an absence by reviewing what exists" principle, shown applied here to a document instead of a pipeline.

**Screen 3:** The fixed output structure, shown next to Lesson 2's, with the genuine reuse made visible.

**Screen 4:** Three failure modes, with "missed clause" specifically marked as structurally different — an omission, not an error.

**Screen 5:** The two-layer verification gate — accuracy (100%, checking what exists) and completeness (scanning for what's missing) — shown as answering genuinely different questions.

**Screen 6:** A clause type present in the source document but absent from the output, made visible as a structural gap rather than something requiring memory to catch.

**Screen 7:** *"You cannot verify the accuracy of something that was never extracted."* Pause. *"That's a different question, and it needs a different check."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Extract from a real contract** you have access to (a lease, an employment agreement, a vendor contract) into the fixed structure.

**Part 2 — Run the accuracy check, 100%,** every value against its cited source page.

**Part 3 — Run the completeness check separately.** Scan the actual document for standard clause types and confirm each is either represented or genuinely absent — don't just re-read your output, re-read the source.

**Part 4 — If you find a missed clause type**, expand your extraction prompt and rerun both checks.

**Part 5 — The Decision Moment:** Before doing Part 3, guess how many clause types you'd expect to find missing. Then actually run the check. If your guess was zero and the real number wasn't, that's the proof this second layer isn't redundant with the first — accuracy checking alone would have told you everything was fine.

---

## ✅ Quiz

**Question 1:** Why is "a missed clause" described as structurally different from the failure modes covered in Lessons 1 through 4?

- A) Missed clauses only occur in legal documents, unlike any other failure mode in this track
- B) It's an omission failure, not an accuracy failure — the extracted fields can be perfectly correct while a real clause in the document simply never gets pulled into the output at all, meaning a check that only verifies what WAS extracted can never catch what wasn't ✅
- C) Missed clauses are impossible to fix once discovered, unlike other failure modes in this track
- D) This failure mode requires a different AI tool than the one used for accuracy checking

**Question 2:** Why does the lesson specifically connect this case's completeness check to Lesson 4's daily reconciliation check?

- A) Both checks use the exact same automation tools (Zapier and Make)
- B) Both checks are optional and can be skipped if the operator is confident in the system
- C) This connection is incidental and not something the lesson actually draws attention to
- D) Both address the same underlying structural problem — you cannot catch an absence by reviewing what exists; Lesson 4's reconciliation check existed because a broken pipeline produces no output to review, and this lesson's completeness check exists because a document can have a real clause that never gets extracted, with nothing in the output signaling the gap ✅

**Question 3:** Why does the fixed output structure in this lesson closely resemble Lesson 2's structure, rather than being built fresh?

- A) It's a genuine case of the same underlying mechanism applying again — both cases extract specific values from documents with a source reference enabling fast verification — and reusing that structure is the correct application of the Master Standard's principle that mechanics get re-derived only when the case genuinely differs, not by default ✅
- B) The output structure was copied without any real consideration of whether it fit this specific case
- C) Airtable and Sheets only support one specific column structure, regardless of the use case
- D) This structure is required by law for any contract-related data extraction

**Question 4:** Why does verifying "every extracted value is accurate" fail to guarantee the extraction is actually complete?

- A) Accuracy verification is inherently less reliable than completeness verification for any document type
- B) Accurate extraction and complete extraction require different building tools entirely
- C) Accuracy checking only evaluates what was actually extracted — it structurally cannot say anything about a clause that was never extracted in the first place, since there's nothing in the output to check its accuracy against; completeness requires a separate pass that actively scans the source document itself, not just the output ✅
- D) Accuracy checking is only relevant for financial documents, not for legal contracts specifically

**Question 5:** When the completeness check finds a missed clause type, why does recovery target "the extraction prompt, not the individual document"?

- A) Because the specific document containing the missed clause should simply be discarded and a new one requested from the client
- B) Because the prompt's scope — what categories it explicitly asks about — is the actual cause of the omission; if the prompt never asked about renewal terms, no amount of re-reading that one document will fix the underlying gap, and the same category would likely be missed on the next document too unless the prompt itself is expanded ✅
- C) Because contract documents cannot be re-extracted once an initial pass has been completed
- D) Because targeting the document instead of the prompt would violate client confidentiality agreements

**Question 6:** How does this lesson's hallucinated-field failure mode connect to content covered in an earlier lesson?

- A) It's the same Truth-check discipline introduced in Lesson 3 (verifying a claim traces back to real source data), applied here to extracted fields instead of generated product descriptions — confident output that isn't actually grounded in the source is the same underlying risk in both cases ✅
- B) It connects only to Lesson 2's Source Reference field, and cannot occur if that field is present
- C) It's unrelated to Lesson 3's hallucination check, since one involves extracted data and the other involves generated text
- D) It doesn't connect to any earlier content; this failure mode is unique to contract extraction specifically

**Question 7:** What is the core mindset this lesson teaches?

- A) Verifying accuracy is sufficient on its own for any extraction-based system, regardless of the stakes involved
- B) Completeness checks are only necessary for legal documents specifically, not for other types of structured extraction
- C) The most reliable way to catch a missed clause is to extract from the document multiple times and compare the results
- D) A verification approach that only checks what exists can leave a real, high-stakes gap completely invisible — accuracy and completeness are genuinely different questions, and a system dealing with omission risk needs a check specifically designed to scan for what's absent, not just confirm what's present is correct ✅

---

## 🔑 Key Takeaways

- This case teaches a failure mode Lesson 4 already introduced the concept for: you cannot catch an absence by reviewing what exists
- The fixed output structure reuses Lesson 2's shape correctly — a genuine case of the same mechanism applying again, not something reinvented needlessly
- A missed clause is an omission failure, structurally different from a wrong value — perfectly accurate extraction can still miss the clause that mattered most
- The verification gate has two layers: accuracy (100%, checking what exists) and completeness (scanning the source for what's missing) — these answer genuinely different questions
- Recovery for a missed clause targets the extraction prompt's scope, not the individual document, since the same gap would likely recur on the next document
- The hallucinated-field check is the same Truth-check discipline from Lesson 3, applied to extraction instead of generation
- Real cost driver: verification time, now including completeness-check time specifically, easy to underprice if only API cost is considered

---

## ➡️ Next Lesson

**Phase 3, Lesson 6 — The AI Call Quality Reviewer**

*"This lesson extended Lesson 2's zero-tolerance pattern with a completeness layer. Lesson 6 goes back to Lesson 4's call-transcript infrastructure and adds a genuinely new mechanic on top of it — scoring, not summarizing — and a verification gate that applies different rigor to different parts of the same batch, based on what's actually at stake in each score."*
