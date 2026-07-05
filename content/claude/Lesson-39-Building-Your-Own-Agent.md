# MastermindAI — Claude Course
## Module 5 — Lesson 39
### "Building Your Own Claude-Powered Agent — Putting It All Together, Safely"

---

## 🎯 Goal
The student finishes this lesson — and Module 5 — understanding what happens when a REAL task draws on MULTIPLE of Lessons 32-38's capabilities at once: does REVIEW simply add up step-by-step, or does the COMBINATION itself need a look at the WHOLE? Does SCOPING simply add up, or can combining capabilities create PATHWAYS that didn't exist in either piece alone? This lesson works through a realistic combined example, then closes Module 5 with a practical approach to building genuinely useful, genuinely safe combined workflows.

---

## 📖 Lesson Text

---

**Lessons 32-38 each covered ONE piece: Claude Code, Claude in Chrome, Claude in Excel/PowerPoint, Cowork, Skills, MCP connectors. Each piece had its OWN review/scoping considerations. This lesson asks the question Lesson 38's Part 5 set up: what happens when a task uses SEVERAL pieces TOGETHER?**

---

**Part 1 — A Worked Example: A Combined Task**

**Consider a realistic combined task: "Each week, check my project management tool for tasks due (a CONNECTOR, Lesson 38), pull the related files from my project folder (COWORK, Lesson 36), and produce a status summary in MY USUAL FORMAT (a SKILL, Lesson 37) as a Word document."**

**This SINGLE task touches THREE of Module 5's pieces — and is also RECURRING (Lesson 36's Part 5). It's a realistic example of "building your own agent": not ONE capability, but several working TOGETHER toward a goal.**

**How to use Claude:**

*Notice: describing this task STILL uses Lesson 2's principles (goal, context, format) — nothing new in HOW you describe it. What's NEW is what happens BEHIND the description: Claude may use a CONNECTOR, then COWORK's file access, then a SKILL's format — multiple pieces, one task. Parts 2-3 examine what this COMBINATION means for review and scoping.*

---

**Part 2 — Does REVIEW Simply Add Up? The Whole-Chain Question**

**Each piece in Part 1's example has ITS OWN plan-then-approve moment (Lessons 32-33's Part 4, extended through 34-38). Reviewing EACH STEP individually is necessary — but is it SUFFICIENT? Connecting to Lesson 30's Extended Thinking (reviewing a WHOLE document, not just sections): a combined task has a WHOLE SHAPE — the SEQUENCE of pieces, and how information flows BETWEEN them — that might not be fully visible from any SINGLE step's plan.**

**How to use Claude:**

*For a COMBINED task — in addition to reviewing each step (Lessons 32-38's individual review principles) — it's worth asking about the WHOLE: "does this overall SEQUENCE make sense? Does information flowing from [piece A] to [piece B] make sense, given what EACH piece can access?" This is Lesson 30's "look at the whole, not just parts" applied to a CHAIN of agentic steps, not a single document.*

---

**Part 3 — Does SCOPING Simply Add Up? The New-Pathways Question**

**This is the MOST IMPORTANT part of this lesson, connecting directly to Lesson 34's prompt injection logic: Lesson 36 scoped Cowork to a FOLDER; Lesson 38 scoped a CONNECTOR to a SERVICE. Each, ALONE, is appropriately scoped. But COMBINED — information READ from one piece (a connector) could potentially be WRITTEN somewhere via ANOTHER piece (Cowork's folder access) — creating a PATHWAY that DIDN'T EXIST when each piece was considered SEPARATELY.**

**How to use Claude — being appropriately careful:**

*For a combined task — ask: "given what gets READ (from connectors, files, pages) and what gets WRITTEN/ACTED ON (files created, messages sent, accounts touched) — is there a PATHWAY here I wouldn't have approved if I'd thought about it DIRECTLY?" Connecting to Lesson 34's Part 2 (content not under your control potentially influencing actions) — a combined task where INFORMATION FROM ONE SOURCE influences ACTIONS IN ANOTHER PLACE is EXACTLY the shape where Lesson 34's caution applies, even if NEITHER piece alone seemed risky.**

---

**Part 4 — A Practical Approach: Build Incrementally, Review the Combination**

**Connecting to Lesson 33's "good first project" (small, low-stakes) — for a COMBINED task: get EACH PIECE working ALONE first (Lesson 33's approach, per piece), THEN combine — reviewing the COMBINED plan with Parts 2-3's questions in mind, ESPECIALLY before making it RECURRING (Lesson 36's Part 5 — issues in recurring tasks repeat).**

**How to use Claude — the practical sequence:**

*1) Get the CONNECTOR working alone (can Claude read what I expect?). 2) Get COWORK's file step working alone (does it produce what I expect, in the right folder?). 3) THEN combine — and review the COMBINED plan (Part 2) AND the resulting pathways (Part 3) BEFORE making it recurring. ONE additional rule: if ANY piece in the chain touches something from Lesson 34's "never list" (Part 3) — the WHOLE CHAIN inherits that caution, regardless of how useful the other pieces are.*

---

**Part 5 — Closing Module 5: The Arc, Complete**

**Module 5's genuine arc: Lesson 32 (honest expectations) → Lesson 33 (first project, the core loop) → Lessons 34-35 (specialized contexts, browser and office apps) → Lesson 36 (no-terminal desktop agent) → Lesson 37 (saving what works) → Lesson 38 (connecting to other tools) → THIS lesson (combining pieces, safely). Throughout: Claude's capabilities are GENUINELY impressive — and REVIEW + SCOPING, now shown to matter even MORE when capabilities COMBINE, are not obstacles to this — they're what makes USING these capabilities WELL look like.**

**How to use Claude — looking ahead to Module 6:**

*Module 5 covered SPECIALIZED, often professional/technical contexts. Module 6 shifts to DAILY LIFE — writing, learning, decisions, and more — where MUCH of Modules 1-4 (and SOME of Module 5, where genuinely relevant) apply to everyday situations. The THROUGH-LINE remains, at EVERY scale this course has covered: genuine capability, and thoughtful practice, together.*

---

**The mindset that makes this lesson — and Module 5 — genuinely valuable:**

**For beginners — Part 3's "new pathways" point might feel ADVANCED, but the QUESTION is simple: "given what this can READ and what this can DO — is there a CONNECTION here I wouldn't have approved directly?" This question scales DOWN to even simple combinations.**

**For professionals building genuinely useful automated workflows — Part 4's incremental approach (each piece alone, then combined, then recurring) is PRACTICAL risk management: most issues are easier to spot in a SMALL, NEW combination than in something already running on a SCHEDULE.**

**Module 5 is complete: six specialized pieces (Lessons 32-38), and now (Lesson 39) how they combine — with REVIEW and SCOPING as threads that don't just persist when capabilities combine, but become MORE important. Module 6 shifts to daily life — bringing everything from Modules 1-5 to bear on genuinely everyday situations.**

---

## 🎙️ Audio Script

*"Lessons 32-38 each covered one piece — Claude Code, Claude in Chrome, Excel/PowerPoint, Cowork, Skills, connectors — each with its own review and scoping considerations. This lesson asks: what happens when a task uses several pieces together?*

*Part 1 — a worked example, a combined task. Each week, check a project management tool for tasks due — a connector — pull related files from a project folder — Cowork — and produce a status summary in your usual format — a Skill — as a Word document. One task, touching three pieces, and recurring. Describing it still uses Lesson 2's principles — what's new is what happens behind the description.*

*Part 2 — does review simply add up, the whole-chain question. Each piece has its own plan-then-approve moment. Reviewing each step is necessary — but is it sufficient? A combined task has a whole shape — the sequence, and how information flows between pieces — that might not be visible from any single step's plan. Worth asking about the whole: does this overall sequence make sense, does information flowing from one piece to another make sense given what each can access?*

*Part 3 — does scoping simply add up, the new-pathways question. This is the most important part of this lesson. Each piece, alone, is appropriately scoped. But combined — information read from one piece could be written somewhere via another piece — creating a pathway that didn't exist when each was considered separately. Ask: given what gets read and what gets written or acted on — is there a pathway here I wouldn't have approved if I'd thought about it directly? Information from one source influencing actions in another place is exactly the shape where Lesson 34's caution applies, even if neither piece alone seemed risky.*

*Part 4 — a practical approach, build incrementally, review the combination. Get each piece working alone first. Then combine — and review the combined plan and resulting pathways before making it recurring. One additional rule: if any piece touches Lesson 34's never-list, the whole chain inherits that caution, regardless of how useful the other pieces are.*

*Part 5 — closing Module 5, the arc, complete. Honest expectations, the core loop, specialized contexts, no-terminal desktop agent, saving what works, connecting to other tools, and now — combining pieces safely. Claude's capabilities are genuinely impressive, and review plus scoping — mattering even more when capabilities combine — are what using these capabilities well looks like.*

*For beginners — the new-pathways question is simple and scales down to even simple combinations. For professionals — incremental building is practical risk management. Module 5 is complete — Module 6 brings everything to daily life."*

---

## 🖥️ Visual Guide

**Screen 1:** Three pieces shown — a connector (reading tasks), Cowork (reading/writing files), a Skill (formatting) — combining into ONE weekly task — illustrating Part 1.

---

**Screen 2:** Each piece shown with its OWN review checkmark — PLUS a separate "whole sequence" review encompassing all three — illustrating Part 2.

---

**Screen 3:** Information shown flowing FROM a connector (read) TO a Cowork-written file (write) — with a question mark: "is THIS pathway something I'd have approved directly?" — illustrating Part 3.

---

**Screen 4:** Three steps shown: (1) connector alone, (2) Cowork step alone, (3) combined + reviewed — THEN a "make recurring" step, AFTER the others — illustrating Part 4's sequence.

---

**Screen 5:** Module 5's full arc shown — Lessons 32 through 39 — as a connected path, with REVIEW and SCOPING as threads that THICKEN (become more prominent) at the combination point (Lesson 39).

---

**Screen 6:** Final screen: *"Review and scoping aren't obstacles to using these capabilities."* Pause. *"They're what using them well looks like."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** Think of a task you do that could combine TWO of Lessons 32-38's pieces — sketch what it would involve.

**Part 2:** For that combination — beyond reviewing each step, ask: does the WHOLE sequence make sense?

**Part 3:** Apply Part 3's question: given what gets read and what gets written/acted on — any pathway you wouldn't approve directly?

**Part 4:** If building this — plan to test each piece ALONE first, then combine, then (only later) make recurring.

**Part 5:** Reflect on Module 5 as a whole (Lessons 32-39) — has your sense of "agentic Claude" changed since Lesson 32's opening framing?

---

## ✅ Quiz

**Question 1:**
How does Part 1's worked example illustrate "a task uses SEVERAL pieces TOGETHER," and what does it mean that "describing this task STILL uses Lesson 2's principles"?

- A) Part 1 argues that combined tasks require an ENTIRELY NEW description language, contradicting "nothing new in HOW you describe it"
- B) The example (check a connector for tasks, pull files via Cowork, format via a Skill, weekly) touches THREE of Module 5's pieces in ONE task; describing this still uses Lesson 2's goal/context/format principles — the DESCRIPTION itself isn't more complex in KIND, just in WHAT it asks for; what's NEW is what happens BEHIND the description — multiple pieces working together — which Parts 2-3 then examine ✅
- C) This example is described as requiring Claude Code specifically, with no other Module 5 pieces being relevant
- D) Part 1 argues that combined tasks are IMPOSSIBLE, contradicting "a realistic combined task"

---

**Question 2:**
How does Part 2 connect "reviewing EACH STEP individually" (necessary) to "is it SUFFICIENT?" — what does "Lesson 30's Extended Thinking (reviewing a WHOLE document, not just sections)" add here?

- A) Part 2 argues that reviewing each step is BOTH unnecessary AND insufficient, contradicting "necessary"
- B) Each piece's own plan-then-approve (Lessons 32-38) is NECESSARY — but Part 2 asks whether it's SUFFICIENT, given that a combined task has a WHOLE SHAPE (the sequence, how information flows between pieces) that might not be visible from any SINGLE step's plan; Lesson 30 established reviewing a WHOLE document for issues not visible in any single section — Part 2 applies this SAME logic to a CHAIN of steps: the SEQUENCE itself, not just each step, may need review ✅
- C) This connection means Lesson 30 is now IRRELEVANT, having been fully covered already
- D) Part 2 argues that individual step review should be ABANDONED in favor of whole-chain review, contradicting "necessary"

---

**Question 3:**
Why does the lesson describe Part 3 as "the MOST IMPORTANT part of this lesson," and what "NEW PATHWAY" does it describe?

- A) Part 3 is described as the LEAST important part, contradicting "most important"
- B) Lesson 36 scoped Cowork to a folder, and Lesson 38 scoped a connector to a service — EACH, ALONE, appropriately scoped; Part 3's new pathway is that COMBINED, information READ from one piece (a connector) could be WRITTEN somewhere via ANOTHER piece (Cowork's folder access) — a pathway from READ to WRITE that DIDN'T EXIST when each piece's scope was considered SEPARATELY; this is "most important" because it's a risk that EMERGES FROM COMBINATION, invisible when evaluating each piece's scoping individually ✅
- C) Part 3 argues that combining pieces ELIMINATES all scoping concerns, contradicting "a pathway that DIDN'T EXIST"
- D) This pathway only applies to combinations involving exactly four pieces; combinations of two or three are described as exempt

---

**Question 4:**
How does Part 3 connect this "new pathway" to "Lesson 34's prompt injection logic" and "Lesson 34's Part 2 (content not under your control potentially influencing actions)"?

- A) Lesson 34 is described as having no relevance to combined tasks, contradicting Part 3's explicit connection
- B) Lesson 34's Part 2 described prompt injection as content (not under the user's/Claude's control) potentially influencing Claude's ACTIONS; Part 3 notes that a combined task where INFORMATION FROM ONE SOURCE (e.g., a connector reading external content) INFLUENCES ACTIONS IN ANOTHER PLACE (e.g., Cowork writing files) is EXACTLY this shape — even if NEITHER piece alone seemed risky, the READ-then-ACT combination is structurally the kind of pathway Lesson 34 cautioned about, now arising from COMBINING capabilities rather than from a single browser context ✅
- C) This connection means Lesson 34 only applies to Claude in Chrome specifically, and is explicitly INAPPLICABLE to other contexts, contradicting Part 3's application
- D) Part 3 argues that prompt injection is IMPOSSIBLE outside of browsers, contradicting Lesson 34's framing as a category-wide risk

---

**Question 5:**
What "practical sequence" does Part 4 propose for building a combined task, and why does it recommend testing pieces "ALONE first"?

- A) Part 4 recommends building the FULL combination immediately, with no incremental steps, contradicting "build incrementally"
- B) Part 4's sequence: (1) get the connector working alone (can Claude read what's expected?), (2) get Cowork's file step working alone (does it produce what's expected, in the right folder?), (3) THEN combine — reviewing the combined plan (Part 2) and pathways (Part 3) BEFORE making it recurring; testing ALONE first means issues with EACH PIECE INDIVIDUALLY (is this piece working as expected?) can be identified and fixed BEFORE the ADDITIONAL complexity of Parts 2-3's combination-level questions is layered on top ✅
- C) This sequence only applies to combinations involving Claude Code; other combinations are described as not needing incremental testing
- D) Part 4 argues that "alone first" means each piece must be used PERMANENTLY in isolation, never actually combined

---

**Question 6:**
What "ONE additional rule" does Part 4 propose regarding "Lesson 34's 'never list'" for combined tasks?

- A) Part 4 argues that the never-list is IRRELEVANT to combined tasks, contradicting "the WHOLE CHAIN inherits that caution"
- B) Part 4's rule: if ANY piece in a combined chain touches something from Lesson 34's never-list (Part 3 — banking, payment, government ID, critical account credentials) — the WHOLE CHAIN inherits that caution, REGARDLESS of how useful the OTHER pieces are; this means a combination can't be evaluated piece-by-piece for never-list purposes — if ONE piece in the chain involves a never-list item, the CAUTION applies to the COMBINATION as a whole, not just that one piece in isolation ✅
- C) This rule means combined tasks are AUTOMATICALLY EXEMPT from the never-list, contradicting "inherits that caution"
- D) Part 4 argues that the never-list only applies if ALL pieces in a chain touch it, not just one

---

**Question 7:**
How does Part 5 describe Module 5's "genuine arc" (Lessons 32-39), and what does it mean that review and scoping "don't just PERSIST when capabilities combine, but become MORE important"?

- A) Part 5 argues that Lessons 32-38 are UNRELATED to this lesson, contradicting "the arc, complete"
- B) The arc: honest expectations (32) → first project/core loop (33) → specialized contexts, browser and office apps (34-35) → no-terminal desktop agent (36) → saving what works (37) → connecting to other tools (38) → combining pieces safely (39, this lesson); "don't just persist... become MORE important" refers to Parts 2-3's findings — review needs to extend to the WHOLE SEQUENCE (not just each step), and scoping needs to consider NEW PATHWAYS that emerge from combination (not just each piece's individual scope) — meaning these aren't simply "the same considerations, repeated" but considerations that GROW when capabilities combine ✅
- C) Part 5 argues that review and scoping become LESS important as capabilities combine, contradicting "become MORE important"
- D) This description means Module 5's arc has NO logical progression, with lessons in random order

---

## 🔑 Key Takeaways
- A combined task (using multiple Module 5 pieces toward one goal) is still described using Lesson 2's principles — what's new is what happens behind the description, not how it's requested
- Reviewing each step (Lessons 32-38's individual principles) is necessary but not necessarily sufficient — a combined task has a whole shape (sequence, information flow) worth reviewing too, extending Lesson 30's "whole document" logic to a chain of steps
- Combining appropriately-scoped pieces can create NEW pathways (e.g., read-from-connector to write-via-Cowork) that didn't exist when each piece was scoped separately — this is the most important consideration in this lesson
- This new-pathway risk is structurally the same shape as Lesson 34's prompt injection caution — information from one source influencing actions elsewhere — now arising from combination rather than a single context
- Build incrementally: test each piece alone, then combine and review the combination (sequence + pathways), before making anything recurring
- If any piece in a combined chain touches Lesson 34's never-list, the whole chain inherits that caution — evaluated as a combination, not piece-by-piece
- Module 5's arc shows review and scoping growing in scope as capabilities combine — not obstacles to using these capabilities, but what using them well looks like

---

## ➡️ Next Module
**Module 6 — Claude in Daily Life: Practical Applications**

*"Modules 1-5 built a comprehensive foundation: communication (Module 1), workspace (Module 2), building with Artifacts (Module 3), deep work with documents/research/analysis (Module 4), and agentic Claude — individually and combined (Module 5). Module 6 shifts to DAILY LIFE — writing and editing in your own voice, learning new things, working through decisions, difficult conversations, career documents, and more. This module is intentionally open-ended — bringing together everything established so far, applied to genuinely everyday situations. Lesson 40 begins with writing and editing: finding YOUR voice with Claude's help, not generic AI-sounding output."*
