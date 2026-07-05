# MastermindAI — Applied AI Operator
## Phase 3: Business Workflow Systems — Lesson 8
### "The Internal Knowledge Base Chatbot — When Sources Disagree With Each Other"

---

## 🎯 Goal

By the end of this lesson you'll be able to build an internal chatbot for a business's own staff, grounded in multiple company documents — and handle two problems Lesson 7's single-document bot never had to face: source documents that actively contradict each other, and the question of whether a given user should even see a given source. The core idea: this uses the same underlying technology as Lesson 7, but the real-world context changes what actually breaks first.

---

## 📖 Lesson Text

**An employee asks the internal HR bot about the expense reimbursement policy. It confidently cites a number from a wiki page written three years ago. The actual, current policy — in a newer official PDF nobody archived the old wiki page in favor of — says something different. The bot wasn't hallucinating. It was accurately quoting a real, genuine source. The source was just wrong.**

---

**Same mechanism as Lesson 7, different dominant risk**

This system uses the identical underlying technique from Lesson 7 — a chatbot grounded in real documents, refusing to guess when nothing covers a question. What's genuinely different isn't the technology, it's the environment it operates in. A single product manual doesn't conflict with itself. A company's internal documentation — accumulated over years, across departments, with old wikis sitting next to current official policy — very often does. That shift changes which failure mode dominates and adds one Lesson 7 never needed to address at all.

---

**The exact stack**

Same as Lesson 7: Replit or Lovable for interface and hosting, Claude or ChatGPT API with source documents as context. What's different is the source set itself — multiple documents, often from different departments, accumulated over different time periods, rather than one product manual.

---

**The failure map — one inherited risk elevated to dominant, one genuinely new one**

**Conflicting documents, elevated.** Lesson 7 listed this as one of five roughly-equal risks. Here it's the dominant one, because internal knowledge bases are exactly where outdated wikis, superseded policy drafts, and current official documents coexist without anyone having cleaned up the old versions. This isn't a rare edge case for this system — it's close to the default state of most real internal documentation.

**Access control — genuinely new to this case.** Lesson 7's customer-facing bot answered questions any customer could ask, grounded in documents any customer could see anyway (a public product manual). This system may need to respect that not every employee should see every source — an HR bot might be grounded partly in documents about specific disciplinary cases that only HR staff should ever access. This is not a question of whether an answer is accurate. It's a question of whether this specific user should be shown this specific source at all, and it's a dimension Lesson 7 never had to consider.

---

**The pre-launch step Lesson 7 didn't need: a document conflict audit**

Before this system goes live, actually read through the source documents together — not test the bot, read the sources directly — and flag anywhere they might contradict each other. For each conflict found, someone has to actually decide which document is current and authoritative, not let the bot silently pick one when a real question triggers the conflict. Where possible, remove or explicitly mark the outdated document as superseded before launch, rather than leaving it in the source set for the bot to potentially retrieve from.

**This step doesn't replace Lesson 7's adversarial test — it comes first.** Lesson 7's three-uncovered-questions test still applies here directly. The conflict audit is additional, specific to this case's dominant risk, not a substitute for the general pattern.

---

**The verification gate — Lesson 7's structure, with one addition**

Layer 1 (pre-launch adversarial test) and Layer 2 (ongoing conversation-log review) both apply exactly as Lesson 7 built them. The addition here: Layer 1 also has to test conflict scenarios specifically — ask a question you know two source documents would answer differently, and confirm the bot either flags the conflict explicitly or defers to the document you've established as authoritative, rather than confidently picking one at random.

**If access control is relevant for this client:** verify directly, with a real second account or role, that a restricted document genuinely isn't surfaced to a user who shouldn't see it — the same two-account isolation discipline Foundations teaches for authentication, applied here to document-level access instead of account-level access.

---

**Recovery**

**A conflict discovered live** (an employee got two different answers on two different occasions because two source documents disagreed): this is not a prompt fix. Someone with real authority has to decide which policy is actually current — this often means asking an actual manager or HR contact, not something the operator can resolve alone. Once decided, the outdated document gets removed or explicitly marked superseded, and the conflict-scenario test from the verification gate gets rerun to confirm the fix held.

**An access-control failure** (a restricted document got surfaced to the wrong user): this is treated with the same seriousness as any data-isolation failure in this track — stop, diagnose specifically how the restriction failed, fix it, and reverify with a real test account before the system goes back live.

---

**The economics, and a note on who's actually buying**

Similar tier to Lesson 7: $500–2,000 build, $100–300/month maintenance. Worth naming directly: **the buyer here is the business itself, for its own staff's use** — not an individual client paying for something customer-facing. This changes the sales conversation slightly (you're pitching internal efficiency and reduced repeated questions to management, not customer experience), but the underlying pricing logic and real cost driver (ongoing review time, now including periodic conflict re-audits as documents get updated) stays the same as Lesson 7's.

---

## 🎙️ Audio Script

*"An employee asks the internal HR bot about expense reimbursement. It confidently cites a number from a wiki page three years old. The actual current policy, in a newer PDF nobody archived the old page in favor of, says something different. The bot wasn't hallucinating. It was accurately quoting a real source. The source was just wrong.*

*Same mechanism as Lesson 7, different dominant risk. A single product manual doesn't conflict with itself. A company's internal documentation, accumulated over years across departments, very often does.*

*Two things distinguish this case. Conflicting documents, elevated from one of five risks to the dominant one — internal knowledge bases are close to the default state for exactly this problem. And access control, genuinely new: not every employee should see every source, and that's a question about whether this user should see this document at all, not whether an answer is accurate.*

*A new pre-launch step Lesson 7 didn't need: a document conflict audit. Read the actual sources together before launch, flag contradictions, and have someone with real authority decide which document is current. This doesn't replace Lesson 7's adversarial test — it comes first, in addition to it.*

*The verification gate reuses Lesson 7's two layers directly, with one addition: test conflict scenarios specifically, questions you know two sources would answer differently, confirming the bot flags the conflict or defers to the established authoritative source. If access control matters here, verify it directly with a real second account — the same two-account discipline from Foundations, applied to documents instead of accounts.*

*Recovery for a live conflict isn't a prompt fix — someone with real authority has to decide which policy is actually current, often meaning an actual conversation with a manager or HR contact. Recovery for an access failure gets the same seriousness as any data-isolation failure in this track.*

*The buyer here is the business itself, for its own staff — worth naming directly, since it changes the sales conversation even though the underlying pricing and cost logic stays the same as Lesson 7's."*

---

## 🖥️ Visual Guide

**Screen 1:** An outdated wiki page and a current policy PDF, both real, both genuine sources, disagreeing with each other — the actual danger this lesson addresses.

**Screen 2:** Lesson 7's five risks shown with "conflicting docs" elevated and highlighted as dominant here, plus "access control" added as a genuinely new sixth consideration.

**Screen 3:** The document conflict audit — source documents read side by side before launch, contradictions flagged and resolved.

**Screen 4:** Lesson 7's two-layer gate, with a conflict-scenario test explicitly added to Layer 1.

**Screen 5:** A restricted document correctly withheld from a second, lower-access test account — the access-control verification in action.

**Screen 6:** Recovery for a conflict shown as a real decision by a real authority, not a prompt edit — contrasted with every prior lesson's prompt-level recovery.

**Screen 7:** *"The bot wasn't wrong."* Pause. *"The source it correctly quoted was."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Gather multiple real internal documents** for one topic area (HR policy, IT procedures, onboarding) from a business you have access to, including at least one that might be outdated.

**Part 2 — Run the document conflict audit.** Read the sources side by side. Flag any contradiction, and determine which document should be treated as authoritative.

**Part 3 — Build the bot**, with the outdated or superseded document either removed or explicitly marked in the system prompt as not authoritative.

**Part 4 — Run Lesson 7's adversarial test, plus a conflict-scenario test**: ask a question the two documents would have answered differently before your audit, and confirm the bot now answers correctly.

**Part 5 — The Decision Moment:** If you hadn't done the conflict audit first, would the adversarial test alone have caught this specific risk? Most conflict scenarios only surface if you deliberately go looking for them, the same way Lesson 7's uncovered-topic risk only surfaces if you deliberately test for it. Write down one sentence on why a pre-launch audit is necessary here in a way it wasn't in Lesson 7.

---

## ✅ Quiz

**Question 1:** Why does this lesson describe "conflicting documents" as the dominant risk here, when Lesson 7 treated it as one of five roughly-equal risks?

- A) Conflicting documents are impossible to detect using the tools taught in Lesson 7
- B) Internal knowledge bases accumulated over years across departments very often contain outdated wikis and superseded drafts alongside current official documents — this makes document conflict close to the default state for this specific context, rather than a rare edge case, unlike Lesson 7's single product manual which doesn't conflict with itself ✅
- C) This risk only applies to HR-related documents specifically, not to other types of internal documentation
- D) Conflicting documents are a new failure mode invented specifically for this lesson, unrelated to anything in Lesson 7

**Question 2:** What specifically makes "access control" a genuinely new consideration in this lesson that Lesson 7 never needed to address?

- A) Access control is a feature exclusive to Replit and Lovable that wasn't available for Lesson 7's build
- B) This consideration applies exclusively to government or regulated industry clients
- C) Access control only matters for businesses with more than 50 employees
- D) Lesson 7's customer-facing bot answered questions any customer could ask, grounded in documents any customer could already see; this system may need to restrict whether a specific user should see a specific source at all — a question about permission to view content, not about whether an answer is accurate, which Lesson 7's context never required ✅

**Question 3:** Why does the document conflict audit happen "before" Lesson 7's adversarial test, rather than replacing it?

- A) The conflict audit and the adversarial test check for exactly the same thing, making the audit redundant once the test is run
- B) The adversarial test is only relevant for systems that have already passed a conflict audit
- C) The conflict audit is additional and specific to this case's dominant risk — reading source documents directly to catch and resolve contradictions before launch — while Lesson 7's general adversarial test (checking the system correctly declines on uncovered questions) still applies here in full; one doesn't substitute for the other ✅
- D) The conflict audit replaces the need for any ongoing conversation-log review after launch

**Question 4:** Why does recovering from a live document conflict require involving "someone with real authority," rather than the operator simply editing the system prompt?

- A) Determining which of two genuinely conflicting company documents is actually current and correct is a real organizational decision, not a technical one — the operator building the system isn't positioned to know which policy is actually in effect, so resolving the conflict requires someone with the authority to make that call, not just a prompt-level fix ✅
- B) Editing a prompt is more expensive than involving a manager or HR contact, making this purely a cost decision
- C) System prompts cannot technically be edited once a knowledge base bot has been deployed
- D) This requirement only applies to conflicts discovered during the pre-launch audit, not to conflicts found after launch

**Question 5:** Why does verifying access control require "the same two-account isolation discipline Foundations teaches for authentication, applied to document-level access instead of account-level access"?

- A) Because Foundations' authentication content is a required prerequisite specifically for this lesson, unlike any other lesson in this track
- B) Because the underlying verification principle is the same regardless of what's being restricted — creating a real second account with different permissions and directly confirming that restricted content genuinely isn't surfaced is the only way to verify a restriction actually holds, whether the restriction is about account access or about which documents a chatbot is allowed to draw from ✅
- C) Because document-level access control is technically implemented using the exact same code as account-level authentication
- D) Because this discipline only applies to systems that have failed a prior verification check

**Question 6:** Why does this lesson explicitly note that "the buyer here is the business itself, for its own staff's use," rather than treating this identically to Lesson 7's sales approach?

- A) Because internal tools cannot legally be sold using the same pricing structure as customer-facing tools
- B) Because this distinction changes the underlying technology required to build the system
- C) Because internal tools are never profitable as a service offering, unlike customer-facing tools
- D) Because this changes the sales conversation — pitching internal efficiency and reduced repeated questions to management, rather than customer experience to an individual client — even though the underlying pricing logic and real cost driver remain the same as Lesson 7's ✅

**Question 7:** What is the core mindset this lesson teaches?

- A) Internal knowledge base chatbots should be avoided entirely given the added complexity of conflict resolution and access control
- B) Document conflicts are rare enough in most businesses that the conflict audit step can typically be skipped
- C) The same underlying RAG technique from Lesson 7 needs its verification approach adapted, not rebuilt from scratch, when the real-world context changes what's most likely to actually go wrong — conflicting sources becoming the dominant risk and access control becoming newly relevant both come from the nature of internal documentation, not from a technical difference in the system itself ✅
- D) Access control should always be built into every chatbot in this track, regardless of whether the source documents are public or private

---

## 🔑 Key Takeaways

- Same underlying RAG technique as Lesson 7 — what changes is the real-world context, which shifts which risks actually dominate
- Conflicting documents, one of five risks in Lesson 7, becomes the dominant risk here because internal knowledge bases accumulate contradictory versions by default
- Access control is genuinely new: a question of whether a user should see a source at all, not whether an answer is accurate
- The document conflict audit is an additional pre-launch step, not a replacement for Lesson 7's adversarial test
- Recovery from a live conflict requires real organizational authority to resolve, not a prompt-level fix
- Access control verification reuses the two-account isolation discipline from Foundations, applied to documents instead of accounts
- The buyer is the business itself for internal use — the sales pitch differs even though the pricing logic doesn't

---

## ➡️ Next Lesson

**Phase 3, Lesson 9 — The Voice Note Summary Agent**

*"Lessons 4 through 8 all had a separate operator verifying someone else's output. Lesson 9 is the first case where the person using the system is also its own verifier by default — and the first system built around a genuinely different problem: not catching errors, but catching the moments where the AI simply doesn't have enough context to know what the speaker actually meant."*
