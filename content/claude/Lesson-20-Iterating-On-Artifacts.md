# MastermindAI — Claude Course
## Module 3 — Lesson 20
### "Iterating on Artifacts — Refining, Debugging, and Redesigning Through Conversation"

---

## 🎯 Goal
The student finishes this lesson with specific, practical techniques for the most common FRICTION POINTS in Artifact iteration: describing something that "doesn't work" clearly (no-code debugging), distinguishing a small refinement from a genuine redesign (Lesson 3's Part 4, applied to Artifacts), and getting unstuck when repeated adjustments aren't converging toward something that works. This is the lesson that makes everything built in Lessons 15-19 SUSTAINABLE — because building is only half the skill; iterating until something is actually right is the other half.

---

## 📖 Lesson Text

---

**Lessons 15-19 covered BUILDING — from single tools to multi-feature apps. A consistent theme: the first version is a starting point, not a final product. This lesson is about making the ITERATION itself effective — specifically, the moments where iteration gets STUCK: something isn't working, repeated adjustments don't seem to be converging, or it's unclear whether to refine or redesign.**

---

**Part 1 — Describing "It Doesn't Work" Clearly: No-Code Debugging**

**In a code context, "it doesn't work" might mean a specific error message — precise, searchable, pointing to something specific. In a no-code Artifact context, "it doesn't work" is often VAGUER — something behaves unexpectedly, something doesn't show up, something does the WRONG THING. The challenge: vague descriptions of "doesn't work" tend to produce vague fixes.**

**How to use Claude:**

*Describe WHAT HAPPENS (not just "it doesn't work") and WHAT YOU EXPECTED to happen instead: "When I [do X], it [does Y — describe the actual behavior], but I expected it to [do Z — describe the expected behavior]." This is Lesson 6's content-feedback principle applied specifically to BROKEN BEHAVIOR: pointing to the specific point of divergence between what is and what was expected gives Claude something concrete to address.*

---

**Part 2 — Narrowing Where the Issue Is**

**For multi-feature Artifacts (Lesson 19), "something doesn't work" might be in a SPECIFIC PART — not the whole thing. Narrowing DOWN where the issue is (Part 1) serves two purposes: it gives Claude a more precise target, AND it sometimes reveals that EVERYTHING ELSE is fine and only ONE part needs attention.**

**How to use Claude:**

*"Everything else seems to be working — it's specifically [this part / this interaction / this calculation] that doesn't behave as expected." OR: "I think the issue might be related to [the connection between feature A and feature B / the calculation in the summary / the way this stores data]." Even a TENTATIVE "I think it might be here" is more useful than "something is wrong" — because it tells Claude WHERE to focus, even if the actual cause turns out to be elsewhere.*

---

**Part 3 — Refinement vs. Redesign: Lesson 3's Part 4, Applied to Artifacts**

**Connecting directly to Lesson 3's Part 4 (detail-level issue vs. foundation-level issue) — applied specifically to Artifacts: if what's wrong is a SPECIFIC BEHAVIOR (a calculation is off, a display is formatted badly, a button does the wrong thing) — that's a REFINEMENT: a targeted fix within the existing structure. If what's wrong is that the OVERALL APPROACH doesn't match how someone actually wants to use it (the whole STRUCTURE is organized in a way that doesn't suit the real use case) — that's closer to a REDESIGN.**

**How to use Claude:**

*If you notice yourself asking for many small targeted fixes that don't seem to be adding up to something that WORKS — pause and ask: "Is the issue that specific things are wrong (details), or that the overall approach / structure doesn't quite match what I actually need?" If it's the latter, naming this explicitly — "I think I need a different APPROACH to how this is organized, not just a series of fixes" — is Lesson 3's Part 4 recommendation: address the foundation, not symptom by symptom.*

---

**Part 4 — Getting Unstuck: When Iteration Isn't Converging**

**A specific, recognizable pattern: making several rounds of adjustments, each one seems reasonable, but the end result doesn't feel like it's getting CLOSER to what's wanted — just differently off. This is often a sign that the underlying DESCRIPTION of what's wanted isn't clear enough to converge on, and more adjustments won't fix that.**

**How to use Claude:**

*When stuck in this pattern — try describing what you WANT from SCRATCH, not what's WRONG with what EXISTS: "Let me step back — what I actually want is [a fresh description of the goal, without referencing the current version's issues]. Can we approach this differently?" This connects to Lesson 3's "restart when the foundation is wrong" — the CURRENT version, even if it took several iterations, might be less useful as a starting point than a clearer fresh description. This isn't a failure — it's recognizing that the DESCRIPTION was the actual issue, not the build itself.*

---

**Part 5 — Documenting What Works: Reusing Successful Patterns**

**A forward-looking point, connecting to Lesson 22 (templates for recurring needs): when an Artifact finally reaches a version that WORKS WELL — the DESCRIPTION that got it there (Parts 1-4's accumulated understanding of what was needed and what wasn't) is ITSELF valuable, beyond just the Artifact. Capturing that description — even informally — means the NEXT similar thing is easier to describe from the start, rather than needing to re-discover through iteration what the right approach was.**

**How to use Claude:**

*Once an Artifact is in a good state — consider asking: "Can you summarize what makes this current version work well — the key decisions we made, and why they were better than earlier approaches? I want to capture this as a reference for similar things I might build." This is Lesson 13's "search past chats" principle applied PROACTIVELY — creating something searchable/reusable, rather than hoping to find it later.*

---

**The mindset that makes this lesson genuinely valuable — for everyone:**

**Building is visible — you can SEE an Artifact. Iterating WELL is a skill that's less visible but equally important: most of the VALUE in a well-built Artifact comes from the iteration that refined it, not just the first version. This lesson names the friction points that make iteration frustrating — vague descriptions of what's wrong (Part 1), not knowing where to look (Part 2), not distinguishing refinement from redesign (Part 3), not recognizing when the description itself is the issue (Part 4) — and gives concrete handles for each.**

**For beginners — Part 1's "what happens vs. what I expected" habit is transferable far beyond Artifacts: it's a generally useful way to describe any problem with any tool or system, and makes ANY problem-solving conversation more productive. For professionals — Part 3's refinement-vs-redesign distinction is genuinely valuable in any context where iterative work can drift into "adding more things to something that's fundamentally not working" — which is a common and costly pattern in project work generally, not just AI-built tools.**

---

## 🎙️ Audio Script

*"Lessons 15-19 covered BUILDING. A consistent theme: the first version is a starting point. This lesson is about making ITERATION itself effective — specifically when it gets stuck: something isn't working, adjustments aren't converging, or it's unclear whether to refine or redesign.*

*Part 1 — describing 'it doesn't work' clearly, no-code debugging. Vague descriptions produce vague fixes. Describe WHAT HAPPENS — 'when I do X, it does Y' — and WHAT YOU EXPECTED instead — 'but I expected it to do Z.' Connecting to Lesson 6's content feedback: pointing to the specific divergence between what is and what was expected.*

*Part 2 — narrowing where the issue is. For multi-feature Artifacts, 'something doesn't work' might be in one specific part. 'Everything else works — it's specifically this part that doesn't behave as expected' gives Claude a more precise target. Even a tentative 'I think it might be here' is more useful than 'something is wrong.'*

*Part 3 — refinement versus redesign, Lesson 3's Part 4 applied to Artifacts. A specific behavior that's wrong — a calculation off, a display formatted badly — is a REFINEMENT, a targeted fix. The overall approach not matching how someone actually wants to use it — that's closer to a REDESIGN. If many small fixes aren't adding up — pause and ask if the issue is the overall approach, not specific details.*

*Part 4 — getting unstuck, when iteration isn't converging. Making several rounds of adjustments, each seemingly reasonable, but the result feels differently off rather than closer. This is often a sign the underlying description isn't clear enough to converge on. Try describing what you WANT from scratch, not what's wrong with what exists. The current version might be less useful as a starting point than a clearer fresh description.*

*Part 5 — documenting what works, reusing successful patterns. When an Artifact reaches a version that works well — the description that got it there is ITSELF valuable. Capturing it — 'summarize what makes this version work and the key decisions we made' — creates something reusable for similar future builds, connecting to Lesson 13's search-past-chats principle applied proactively.*

*Building is visible. Iterating WELL is a skill that's less visible but equally important. The friction points — vague descriptions, not knowing where to look, refinement vs. redesign, description being the actual issue — each has a concrete handle in this lesson. Part 1's 'what happens vs. what I expected' habit is transferable to describing any problem with any tool or system."*

---

## 🖥️ Visual Guide

**Screen 1:** "It doesn't work" shown as vague (no target for Claude) — versus "when I do X, it does Y, but I expected Z" shown as specific and actionable — illustrating Part 1.

---

**Screen 2:** A multi-feature Artifact shown with one highlighted section — "everything else works, specifically THIS part" — illustrating Part 2's narrowing technique.

---

**Screen 3:** Two issues shown — a specific calculation error (REFINEMENT: fix this calculation) versus a fundamental structure mismatch (REDESIGN: rethink the approach) — illustrating Part 3's distinction.

---

**Screen 4:** A zig-zag path of adjustments shown — each one changing something but moving in different directions, not converging — with a "step back, describe from scratch" arrow breaking the cycle.

---

**Screen 5:** A completed, working Artifact shown — with a "summary of what makes this work" conversation bubble beside it — illustrating Part 5's proactive documentation.

---

**Screen 6:** Final screen: *"Building is visible. Iterating well is equally important — and less often taught."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** Next time something in an Artifact doesn't work — describe what HAPPENS and what you EXPECTED, before saying "it doesn't work."

**Part 2:** For a multi-feature Artifact with an issue — try narrowing WHERE the issue is, even tentatively.

**Part 3:** If you're making many small fixes and the result still doesn't feel right — ask whether the issue is a specific detail or the overall approach.

**Part 4:** If iteration feels stuck — try describing what you WANT from scratch, rather than what's wrong with what exists.

**Part 5:** Once an Artifact reaches a state you're happy with — ask Claude to summarize what makes the current version work and the key decisions made. Save that summary.

---

## ✅ Quiz

**Question 1:**
Why does Part 1 argue that "vague descriptions of 'doesn't work' tend to produce vague fixes," and what format does it recommend instead?

- A) Part 1 argues that all descriptions of problems are equally useful, contradicting "vague produces vague"
- B) "It doesn't work" doesn't tell Claude WHAT is wrong — it might be a calculation, a display, an interaction — and without specifics, a fix might address the wrong thing or miss the actual issue; the recommended format is: "When I [do X], it [does Y — actual behavior], but I expected it to [do Z — expected behavior]" — connecting to Lesson 6's content-feedback principle (pointing to a specific divergence), which gives Claude something CONCRETE to address ✅
- C) Part 1 recommends using only error codes, never descriptive text, contradicting the no-code context this lesson addresses
- D) This recommendation only applies to Artifacts with more than 10 features; single-feature Artifacts are described as exempt

---

**Question 2:**
How does Part 2's "narrowing where the issue is" serve TWO purposes, and how does a "TENTATIVE 'I think it might be here'" help?

- A) Part 2 argues that narrowing is only possible once the exact cause is known, contradicting "tentative"
- B) Narrowing WHERE an issue is serves two purposes: (1) it gives Claude a more PRECISE TARGET (where to focus rather than searching the whole Artifact), and (2) it sometimes reveals that ONLY ONE PART needs attention, confirming everything else is working; even a TENTATIVE "I think it might be in [this area]" is useful because it directs attention even if the actual cause turns out to be elsewhere — the direction narrows the search, even when the exact location is uncertain ✅
- C) Narrowing only serves ONE purpose (making Claude feel better), making "two purposes" in this question's premise inaccurate
- D) Part 2 argues that tentative narrowing is WORSE than vague descriptions, contradicting its recommendation

---

**Question 3:**
How does Part 3 connect to "Lesson 3's Part 4 (detail-level issue vs. foundation-level issue)" — specifically, what is the Artifacts-specific version of this distinction?

- A) Lesson 3's Part 4 is described as unrelated to Artifacts, making this connection an error
- B) Lesson 3's Part 4 established the iterate-vs-restart heuristic (detail vs. foundation issue); Part 3 applies this to Artifacts: a SPECIFIC BEHAVIOR being wrong (a calculation off, a display formatted badly, a button doing the wrong thing) is a detail-level REFINEMENT — a targeted fix within the existing structure; the OVERALL APPROACH not matching how someone actually wants to use it is a foundation-level issue closer to a REDESIGN — where adding more targeted fixes won't solve the problem because the structure itself is the issue ✅
- C) Part 3 argues that ALL Artifact issues should always be treated as redesigns, contradicting the refinement category
- D) This connection only applies to Artifacts built in the current conversation; Artifacts from past conversations are described as exempt from this distinction

---

**Question 4:**
What pattern does Part 4 identify as the signal of "iteration isn't converging," and why might "more adjustments" not fix it?

- A) The signal is described as identical to a working Artifact, with no difference
- B) The pattern is: several rounds of adjustments, each seemingly reasonable, but the result feels DIFFERENTLY OFF rather than CLOSER — changing something, but without a clear direction toward what's wanted; Part 4 suggests this often means the underlying DESCRIPTION of what's wanted isn't clear enough to converge on — so more adjustments to the CURRENT VERSION won't help, because the issue is that "what's wanted" hasn't been described with enough clarity to guide any iteration toward it ✅
- C) Part 4 argues that "more adjustments" always eventually works, with no ceiling to iteration, contradicting the lesson's framing
- D) This pattern is described as a sign the Artifact should be deleted permanently, not restarted with a clearer description

---

**Question 5:**
Why does Part 4 frame "describing what you want from SCRATCH" as "not a failure," connecting to Lesson 3's restart recommendation?

- A) Part 4 argues that starting from scratch always means the previous work was wasted, contradicting "not a failure"
- B) Lesson 3's Part 4 established that restarting when the FOUNDATION is wrong is often faster than patching; Part 4 of this lesson applies this: if iteration isn't converging because the DESCRIPTION was the issue (not the build), starting with a CLEARER description is addressing the actual problem — the multiple rounds of iteration weren't wasted (they revealed what the current version's approach was and why it didn't quite fit), but the CURRENT VERSION may be less useful as a starting point than a clearer fresh description that incorporates what was learned ✅
- C) Part 4 argues that all work done in a previous version must be explicitly preserved, even when redesigning
- D) This framing only applies if the previous version had more than 5 rounds of adjustments; fewer rounds are described as always fixable

---

**Question 6:**
How does Part 5 connect "documenting what works" to "Lesson 13's 'search past chats' principle applied PROACTIVELY"?

- A) Lesson 13 is described as having no relevance to documenting Artifacts, contradicting Part 5's explicit connection
- B) Lesson 13 established that searching past chats retrieves specific details from previous conversations; Part 5 suggests applying this PROACTIVELY — once an Artifact is in a good state, capturing the description of WHAT MADE IT WORK (key decisions, why they were better than earlier approaches) creates something that CAN BE FOUND later (via search) or reused for similar builds, rather than hoping to re-discover through iteration what the right approach was; creating reusable documentation, rather than assuming it's findable later ✅
- C) Part 5 argues that successful Artifacts should be kept secret and never documented, contradicting "creating something searchable/reusable"
- D) This connection means documenting only matters for Artifacts built in Projects, not standalone conversation Artifacts

---

**Question 7:**
How does the lesson frame Part 1's "what happens vs. what I expected" habit as "transferable far beyond Artifacts"?

- A) Part 1's habit is described as exclusively applicable to Artifacts, with no other uses
- B) Describing WHAT ACTUALLY HAPPENS versus WHAT WAS EXPECTED is a generally useful way to describe any problem with any tool or system — it gives the person helping (Claude, a colleague, a support resource) something CONCRETE to address, rather than "it doesn't work" which requires guessing what "not working" means in the specific context; this pattern applies in debugging software (with actual code), troubleshooting physical things, describing a problem to technical support, or any other context where "what actually happened vs. what should have happened" clarifies the problem ✅
- C) Part 1 argues that "what happens vs. what I expected" is a negative pattern that should be avoided, contradicting its recommendation
- D) This transferability is described as applying only to other AI-related tools, not to non-AI contexts

---

## 🔑 Key Takeaways
- Vague "it doesn't work" descriptions produce vague fixes — describing what HAPPENS and what was EXPECTED is more actionable, connecting to Lesson 6's content-feedback
- Even tentative narrowing ("I think it might be in this part") helps direct Claude's attention more precisely than a general "something is wrong"
- A specific behavior being wrong = REFINEMENT (targeted fix within existing structure); the overall approach not matching actual use = REDESIGN — connecting to Lesson 3's detail-vs-foundation distinction
- When many adjustments aren't converging toward something that works, the issue is often the DESCRIPTION, not the build — describing what's wanted from scratch (Lesson 3's restart principle) is not a failure
- Documenting what made a successful Artifact work (key decisions, what was tried and why) creates reusable knowledge, applying Lesson 13's search-past-chats principle proactively
- Part 1's "what happens vs. what I expected" habit transfers beyond Artifacts to describing any problem with any system
- Iterating well is as important a skill as building — this lesson's friction points (vague descriptions, no location, refinement/redesign confusion, unconverging iteration) each have a concrete handle

---

## ➡️ Next Lesson
**Lesson 21 — Module 3, Lesson 7: Artifacts for Presentations and Documents — When to Use Artifacts vs. Real Files**

*"You've now built a complete toolkit for iterating on Artifacts. In Lesson 21 — Module 3 turns to a specific question many people encounter: when Claude generates something like a document, a presentation outline, or a structured report — should this be an Artifact, or a real file (a Word document, a PDF, a PowerPoint)? This lesson covers when Artifacts are the right format for document-like content, when a 'real file' is more appropriate, and how Claude can produce BOTH — setting up Module 4's deeper work with documents, spreadsheets, and slides."*
