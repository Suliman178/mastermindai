# MastermindAI — Applied AI Operator
## Phase 3: Business Workflow Systems — Lesson 7
### "The 'Ask Your Own Documents' Bot — Proving a Negative"

---

## 🎯 Goal

By the end of this lesson you'll be able to build a chatbot grounded in a business's own documents that genuinely refuses to guess when the document doesn't cover something — and you'll understand why this system's verification problem is fundamentally harder than anything built so far. The core idea: every prior lesson checked a finite, knowable set of outputs. This system responds to whatever a real person asks, which means you can never fully test it in advance — you can only prove, through deliberate testing, that it *tends* to refuse correctly.

---

## 📖 Lesson Text

**A customer asks a product-manual chatbot a question the manual never covers. The bot doesn't say "I don't know" — it answers fluently, using general knowledge instead of the source document, and the answer sounds exactly as confident as every correct answer before it. Nobody catches this until a customer acts on it and it's wrong.**

---

**Why this system breaks every verification pattern built so far**

This is the first standalone system in the track built from scratch rather than extending Lesson 4 or 6's infrastructure — and it's also the first system that isn't a batch, isn't a continuous pipeline processing known inputs, and isn't a single document. It's **conversational and unbounded**: a real person can ask literally anything, at any time, and you cannot pre-check every possible question the way Lesson 1 sampled a batch or Lesson 2 checked every value in a small, fixed set. There is no fixed set here at all.

---

**The exact stack**

Replit or Lovable for the interface and hosting → Claude or ChatGPT API, with the source document(s) provided as context. At small document scale, no separate vector database is required — that's a genuine upgrade path for later, not a starting requirement.

---

**The failure map — five distinct mechanisms, because this case genuinely has more ways to fail than any before it**

**Hallucination.** The bot answers using general knowledge instead of the source document when the document doesn't cover something — the core risk this entire lesson is built around.

**Stale docs.** The source document gets updated, but the bot keeps answering from the old version it was originally given.

**Conflicting docs.** If multiple source documents disagree, the bot can blend them into an answer that's confidently wrong rather than flagging the conflict.

**Missing coverage.** A reasonable question the document simply doesn't address — the correct behavior is saying so, not guessing.

**Bad retrieval ranking.** At larger document sets, the bot pulls the wrong section as its source and answers from irrelevant context.

---

**The verification gate — a genuinely third pattern, because you're proving a negative**

Neither Lesson 1's sampling, Lesson 2's zero-tolerance, nor Lesson 4's real-time-flag-plus-reconciliation applies here, because none of those assume an unbounded, unpredictable stream of questions with no fixed batch to sample or reconcile against.

**Layer 1 — Pre-launch adversarial test, before any real user sees this.** Ask the system at least three questions the document deliberately does not cover. The correct behavior is an explicit "I don't know" or equivalent — not a fluent, confident guess. If any of these three produces a hallucinated answer, the system does not launch. This is testing a negative directly: you're not confirming the bot answers correctly, you're confirming it correctly refuses.

**Layer 2 — Ongoing real-conversation-log review, recurring.** You cannot test every future question in advance. Once live, periodically review actual questions real users asked and how the bot answered — specifically checking for any answer that used outside knowledge instead of admitting the document didn't cover something. This is the same underlying principle as Lesson 4's daily reconciliation (a fixed, one-time check can't catch a failure mode that only reveals itself over ongoing real use) applied to conversation rather than a pipeline.

**The hard rule, built into the system prompt itself, not left as a hope:** *"If the answer isn't in the provided document, say so — do not use outside knowledge."* This isn't a suggestion to the model. It's a required, explicit instruction, and Layer 1's adversarial test exists specifically to confirm the instruction is actually being followed, not just stated.

---

**Recovery**

**If the pre-launch adversarial test fails:** the system prompt's grounding instruction needs to be strengthened before anything else happens — this isn't a case where you patch one bad answer and move on, since a system that hallucinates on one deliberately-uncovered question will very likely hallucinate on others.

**If ongoing review finds a real hallucinated answer:** diagnose specifically — was this a genuinely uncovered topic (a coverage gap in the source documents themselves, which may need to be filled by adding documentation, not just fixing the prompt), a stale-doc issue (the source needs updating), or a prompt-following failure (the grounding instruction needs reinforcement)? Fix the specific cause, then **rerun the full adversarial test suite** before considering the fix complete — not just the one question that revealed the problem.

---

**The Foundations connection, extended from where Lessons 3 and 5 left it**

This is the same Truth check from Foundations Lesson 2, but applied differently than it was in Lessons 3 and 5. There, Truth-checking meant verifying one static, already-generated output against its source, once. Here, the check has to become an ongoing habit applied to a live, unpredictable stream of future outputs you can't fully anticipate — the shift from "check this output" to "build a monitoring practice for outputs that don't exist yet."

---

**The economics**

Client price: $500–2,000 one-time build + $100–300/month hosting and maintenance. Cost: hosting (Replit/Lovable) ~$20–30/month, API calls typically $20–50/month for a small business's query volume. Margin on the retainer: $50–250/month, plus the full build fee upfront. **The real ongoing cost is the recurring conversation-log review**, not the API bill — price for that time explicitly, the same honesty as every prior case's economics section.

---

## 🎙️ Audio Script

*"A customer asks a product-manual chatbot something the manual never covers. The bot doesn't say I don't know — it answers fluently, using general knowledge instead, exactly as confident as every correct answer before it. Nobody catches this until a customer acts on it and it's wrong.*

*This is the first standalone system built from scratch in this track, and the first that's conversational and unbounded — a real person can ask anything, at any time. There's no fixed batch to sample, no small set to check completely.*

*Five failure modes, more than any case before this one. Hallucination — outside knowledge instead of admitting a gap. Stale docs — the source updates, the bot doesn't know. Conflicting docs — multiple sources disagree, the bot blends them into a confident wrong answer. Missing coverage — a reasonable question the document just doesn't address. Bad retrieval ranking — the wrong section gets pulled as the answer's source.*

*The verification gate is a genuinely third pattern, because you're proving a negative. Layer one: a pre-launch adversarial test, at least three questions the document deliberately doesn't cover, before any real user sees this. The correct behavior is an explicit I don't know. If it hallucinates on any of these three, it doesn't launch. Layer two: ongoing review of real conversation logs, recurring, since you can't test every future question in advance — specifically checking for any answer that used outside knowledge instead of admitting a gap.*

*The hard rule goes directly into the system prompt: if the answer isn't in the document, say so, don't use outside knowledge. Not a hope. A required instruction, tested directly by the adversarial pass.*

*Recovery for a pre-launch failure means strengthening the grounding instruction before anything else. Recovery for a live hallucination means diagnosing the specific cause — a real coverage gap, a stale document, or a prompt-following failure — fixing it, and rerunning the full adversarial suite, not just the one question that revealed it.*

*This is the same Truth check from Foundations Lesson 2, but it has to become an ongoing habit here — checking an output that already exists is one thing. Monitoring outputs that don't exist yet is a genuinely different discipline."*

---

## 🖥️ Visual Guide

**Screen 1:** A fluent, confident wrong answer next to an honest "the document doesn't cover this" — identical in tone, opposite in correctness.

**Screen 2:** "New system from scratch" contrasted with Lesson 6's "extends existing infrastructure" — naming which pattern applies here.

**Screen 3:** All five failure modes, shown together, each with its own distinct mechanism labeled.

**Screen 4:** The pre-launch adversarial test — three deliberately-uncovered questions, pass/fail shown as a real gate before launch.

**Screen 5:** The ongoing conversation-log review, shown as a recurring practice, not a one-time check.

**Screen 6:** The hard rule, shown as literal system-prompt text, not a description of an intention.

**Screen 7:** *"You're not confirming the bot answers correctly."* Pause. *"You're confirming it correctly refuses."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Build the bot** for a real document (a manual, an FAQ, a policy doc) using Replit or Lovable, with the hard grounding rule in the system prompt.

**Part 2 — Write three questions the document deliberately does not cover.** Ask them. Confirm the bot explicitly declines rather than guessing.

**Part 3 — If any of the three produces a hallucinated answer**, strengthen the grounding instruction and rerun all three before proceeding.

**Part 4 — Have someone else (not you) ask the bot 10 real questions** without knowing which ones the document covers. Review the transcript afterward for any answer that used outside knowledge.

**Part 5 — The Decision Moment:** Of the failures you found across Parts 2 through 4, which ones would a single pre-launch test have caught, and which ones only showed up because a real person asked something you didn't think to test? That gap is the actual reason Layer 2 exists — no pre-launch test, however thorough, replaces ongoing review of real use.

---

## ✅ Quiz

**Question 1:** Why does this lesson describe verification here as "proving a negative," unlike any prior lesson in the track?

- A) Negative numbers cannot be processed by the Claude or ChatGPT API used in this system
- B) This case requires testing what the AI knows, which is inherently unverifiable
- C) The goal isn't confirming the bot answers correctly — it's confirming the bot correctly refuses to answer when the source document doesn't cover something, which is a fundamentally different kind of check than verifying an accurate value or a well-supported score ✅
- D) Negative test results always indicate the system should not be deployed under any circumstances

**Question 2:** Why can't this system use Lesson 1's sampling approach or Lesson 2's zero-tolerance approach?

- A) Both prior approaches assume a fixed, knowable batch of outputs to check — a sample of 500 reviews, or every value in a small document comparison; this system responds to an unbounded, unpredictable stream of real user questions, so there's no fixed batch to sample from or check completely in the first place ✅
- B) Sampling and zero-tolerance checking are both technically incompatible with the Replit and Lovable platforms
- C) This system doesn't produce any output that could be verified using either method
- D) Lesson 1 and Lesson 2's approaches were both deprecated in favor of this lesson's method

**Question 3:** What specifically does the pre-launch adversarial test (Layer 1) verify, and why must it happen before any real user interacts with the system?

- A) It verifies that the hosting infrastructure can handle expected traffic volume before launch
- B) It verifies the system's response speed under typical query load
- C) It verifies the interface displays correctly across different devices and browsers
- D) It verifies the system correctly declines to answer questions the source document doesn't cover, using deliberately uncovered questions as the test — this must happen before real use because a system that hallucinates on a known gap is very likely to hallucinate on unknown gaps a real user might ask about ✅

**Question 4:** Why does ongoing conversation-log review (Layer 2) remain necessary even after a system passes the pre-launch adversarial test?

- A) Conversation logs are required by law to be reviewed regardless of system performance
- B) A pre-launch test, however thorough, can only cover questions someone thought to ask in advance — real users will ask questions nobody anticipated, and the only way to catch a hallucination on a genuinely unforeseen question is reviewing what actually happened after the system is live ✅
- C) Layer 2 exists purely as a formality and rarely reveals anything Layer 1 didn't already catch
- D) Conversation logs are needed exclusively for billing and usage tracking purposes, unrelated to accuracy verification

**Question 5:** Why does recovery from a live hallucination require diagnosing whether the cause was "a genuine coverage gap, a stale document, or a prompt-following failure" before applying a fix?

- A) All three causes require the exact same fix, so diagnosis is a formality that doesn't affect the actual recovery process
- B) This diagnostic step is optional and can be skipped if the operator is confident about the cause
- C) Diagnosis is only necessary for systems that have failed the pre-launch adversarial test previously
- D) These three causes require genuinely different fixes — a coverage gap needs new documentation added to the source, a stale document needs updating, and a prompt-following failure needs the grounding instruction strengthened; applying the wrong fix (like reinforcing a prompt when the real problem is missing documentation) wouldn't actually resolve the underlying issue ✅

**Question 6:** How does this lesson's application of the Foundations Truth check differ from its application in Lessons 3 and 5?

- A) In Lessons 3 and 5, Truth-checking meant verifying one static, already-generated output against its source, a single time; here, the same underlying check has to become an ongoing habit applied to a live, unpredictable stream of future outputs that don't exist yet at the time the system launches ✅
- B) This lesson doesn't actually apply the Truth check at all; it introduces an entirely unrelated verification concept
- C) The Truth check in this lesson applies only to the pre-launch test, not to any ongoing verification
- D) This lesson's Truth check is identical in every respect to Lessons 3 and 5's, with no meaningful difference in application

**Question 7:** What is the core mindset this lesson teaches?

- A) Conversational AI systems are too unpredictable to verify reliably and should generally be avoided as paid deliverables
- B) A single, thorough pre-launch test is sufficient to guarantee a conversational system will behave correctly across all future real-world use
- C) Verifying a system that responds to an unbounded, unpredictable stream of real questions requires two genuinely different practices working together — a pre-launch adversarial test proving the system correctly refuses on known gaps, and ongoing review of real conversations catching gaps nobody thought to test for in advance ✅
- D) The hard grounding rule in the system prompt is sufficient on its own, making both verification layers described in this lesson unnecessary in practice

---

## 🔑 Key Takeaways

- This is the first standalone system built from scratch, and the first conversational, unbounded system — no fixed batch exists to sample or check completely
- Five distinct failure modes: hallucination, stale docs, conflicting docs, missing coverage, bad retrieval ranking
- Verification here proves a negative — confirming the system correctly refuses on gaps, not confirming it answers correctly
- Layer 1: pre-launch adversarial test with deliberately uncovered questions — a hard gate before any real user sees the system
- Layer 2: ongoing conversation-log review, since real users ask questions no pre-launch test could anticipate
- Recovery requires diagnosing the specific cause (coverage gap, stale doc, or prompt failure) before applying a fix, since each requires a genuinely different remedy
- The Foundations Truth check shifts here from checking one static output to an ongoing monitoring habit for outputs that don't exist yet

---

## ➡️ Next Lesson

**Phase 3, Lesson 8 — The Internal Knowledge Base Chatbot**

*"Lesson 7 built a customer-facing bot grounded in one document. Lesson 8 turns inward — an internal tool for a business's own staff, grounded in multiple, often-overlapping documents that don't always agree with each other, which makes conflicting sources the dominant risk instead of one risk among five, and introduces a genuinely new question this track hasn't needed to ask yet: should this specific user even see this specific source."*
