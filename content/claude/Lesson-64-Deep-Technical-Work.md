# MastermindAI — Claude Mastery
## Module 7 — Advanced — Lesson 64
### "Claude for Deep Technical Work — Code Review, Architecture, and Expert-Level Debugging"

---

## 🎯 Goal

By the end of this lesson you'll know how to get genuinely expert-level technical output from Claude — for code review, system architecture decisions, and complex debugging — using the specific techniques that experienced developers use to go beyond surface-level assistance. The core idea: Claude's technical depth is real, but unlocking it requires providing the context that matches how expert engineers actually think about problems.

---

## 📖 Lesson Text

**There's a large gap between how most people use Claude for technical work and how experienced developers use it. The gap isn't Claude's capability — it's the specificity and depth of what gets provided as input. Claude can reason at a high level about most technical domains. What it can't do is compensate for vague questions with expert-level answers.**

---

**Code review: from surface to depth**

Most code review requests to Claude: "Review this code and tell me if there's anything wrong."

This produces surface-level feedback: style issues, obvious bugs, basic security concerns. Technically useful, rarely surprising.

Expert-level code review requests provide three things the basic request doesn't:

**1 — The context of the code's role**
*"This function is the authentication boundary between the public API and our internal services. Everything that authenticates a request passes through it."*

Knowing the code's role changes what Claude looks for. Authentication boundary code needs scrutiny that a utility function doesn't.

**2 — The specific concerns you're uncertain about**
*"I'm specifically uncertain about: (1) whether the token expiry logic handles clock skew correctly, (2) whether the rate limiting is applied before or after auth validation and whether that ordering matters, (3) whether there's a timing attack surface in the comparison on line 47."*

Naming specific concerns does two things: it focuses Claude's review on the questions that actually matter, and it tells Claude you already understand the basics — producing output at the level you're working at rather than at a level below it.

**3 — What "good" looks like in your context**
*"Our security model assumes [X]. We can accept [Y] but not [Z]. We're optimizing for [correctness over performance / readability over cleverness / etc.]."*

Without this, Claude applies generic good-practice standards that may not match your specific constraints.

---

**System architecture: the right level of abstraction**

Architecture questions to Claude fail in two ways: too abstract ("Is microservices a good choice for us?") and too detailed ("Should I use Redis or Memcached for caching?") without the context that makes either question answerable.

Expert-level architecture discussions with Claude have a specific structure:

**State the constraints that are non-negotiable**
*"We have three engineers. We must integrate with [existing system] via [protocol]. Our compliance requirement means [data can/cannot cross these boundaries]. We have [X budget per month for infrastructure]."*

Constraints are what makes architecture decisions specific rather than theoretical. Without them, Claude gives you the textbook answer. With them, it gives you the answer for your situation.

**State the forces pulling in different directions**
*"We're torn between [option A] and [option B]. The argument for A is [reasoning]. The argument for B is [reasoning]. What we're uncertain about is [specific question]."*

Telling Claude the forces you're already weighing tells it you've done the basic work. It can engage at the level where the hard thinking is happening rather than walking you through the basics you already know.

**Ask for the failure modes, not just the recommendation**
*"If we go with [option], what are the failure modes we should design for? What does this decision make harder to change later? What assumptions is this approach betting on that might not hold?"*

These questions produce architectural thinking, not just architectural preference. A recommendation without failure modes is marketing. A recommendation with failure modes is something you can actually use to make a decision.

---

**Debugging: the systematic approach**

Claude is particularly strong at systematic debugging — working through a problem methodically rather than through intuition. But it needs the full picture to do this well.

**The information Claude needs for expert-level debugging:**

**The symptom, precisely described**
Not "it's not working" — *"The function returns None instead of a user object when called with a valid user ID that exists in the database. This happens consistently on the second call in a session but not the first."*

The precise symptom (None instead of user object, second call not first) contains the root cause. Claude can often identify it immediately from the symptom alone — if the symptom is precise.

**What you've already tried and ruled out**
*"I've confirmed: the user ID exists in the database directly via query, the database connection is valid (other queries in the same session work), the issue is not in the serialization (I've logged the raw database result and it's also None)."*

This prevents Claude from suggesting things you've already tried and focuses its reasoning on what's actually unknown.

**The relevant code, not the whole codebase**
*"The relevant code path is [function A] → [function B] → [database call]. Here are all three."*

More code is not always better. The code path that contains the bug is what Claude needs. Pasting the whole codebase produces recommendations to look in places that aren't relevant.

**The environment and version specifics if relevant**
*"This is Python 3.11, SQLAlchemy 2.0, running on Ubuntu 22.04. The issue appeared after upgrading SQLAlchemy from 1.4 to 2.0."*

Version specifics are often the root cause of intermittent bugs. Claude knows about specific version-change behavior for major libraries. Providing this immediately narrows the hypothesis space.

---

**Extended thinking for hard technical problems**

When a technical problem genuinely resists straightforward reasoning — algorithm design, complex debugging with multiple potential root causes, architectural decisions with many interacting constraints — Extended Thinking produces qualitatively different output.

The difference: Extended Thinking allows Claude to work through the problem systematically before producing a response, rather than generating an answer in a single forward pass. For problems where the right answer requires holding many constraints simultaneously and reasoning about their interactions, the quality difference is real and visible.

When to use it: problems you've been stuck on for hours, algorithm design problems with non-obvious solutions, architecture questions where multiple valid approaches have complex trade-offs, debugging sessions where you've eliminated the obvious causes.

How to frame it: *"I want you to think through this carefully before responding. [full problem description with all relevant context]."* The explicit instruction to think before responding is what activates the mode most effectively.

---

**The expert framing principle**

The single most important principle for deep technical work with Claude: frame the problem the way an expert would frame it to a senior colleague.

A junior engineer asks: "How do I implement caching?"
A senior engineer asks: "I'm implementing caching for [specific read-heavy endpoint] that [specific traffic pattern]. The challenge is [cache invalidation problem] because [reason]. I'm considering [approach A] because [reasoning] but uncertain about [specific question]. What am I missing?"

The senior framing produces senior-level engagement. Claude engages at the level of the question it receives. Framing your technical questions at expert level is the fastest way to get expert-level answers.

---

**The mindset:**

Claude's technical depth is genuine but not automatic. It surfaces when given the context that expert engineers bring to expert conversations: the role of the code, the specific uncertainties, the constraints and forces at play, the failure modes worth designing for. Providing that context is itself a technical skill — it requires you to be clear about what you know, what you don't know, and what would count as a good answer. The discipline of framing questions well often produces insight before Claude responds.

---

## 🎙️ Audio Script

*"There's a large gap between how most people use Claude for technical work and how experienced developers use it. The gap isn't Claude's capability — it's the specificity and depth of what gets provided as input.*

*Code review. Basic request: 'review this code and tell me if there's anything wrong.' Produces surface-level output. Expert-level request provides three things. The role of the code — an authentication boundary needs scrutiny that a utility function doesn't. The specific concerns you're uncertain about — naming them tells Claude you understand the basics and focuses the review on what actually matters. And what 'good' looks like in your context — your security model, your constraints, what you're optimizing for.*

*Architecture. Questions fail in two ways: too abstract without constraints, or too detailed without context. Expert-level architecture discussions state non-negotiable constraints — team size, existing integrations, compliance boundaries, budget. State the forces pulling in different directions — tell Claude the reasoning on each side, so it engages at the level where the hard thinking is happening. And ask for failure modes, not just the recommendation. What does this decision make harder to change later? What assumptions is this approach betting on? A recommendation without failure modes is marketing.*

*Debugging. The symptom, precisely described — 'returns None instead of a user object on the second call in a session but not the first.' That precision often contains the root cause. What you've already tried and ruled out — prevents suggestions for things that aren't the problem. The relevant code path, not the whole codebase. And version specifics when relevant — version-change behavior often is the root cause.*

*Extended Thinking for hard problems: when you've been stuck for hours, when the problem requires holding many constraints simultaneously. Frame it explicitly: 'think through this carefully before responding.'*

*The expert framing principle: frame technical problems the way a senior engineer would frame them to a senior colleague. Claude engages at the level of the question it receives. The discipline of framing questions well often produces insight before Claude responds."*

---

## 🖥️ Visual Guide

**Screen 1:** Basic vs expert-level technical request — same code, two requests, the gap in what's provided and what's produced.

**Screen 2:** Three components of expert code review — role of the code, specific uncertainties, what "good" means in context.

**Screen 3:** Architecture question structure — constraints → forces pulling in different directions → failure modes to design for.

**Screen 4:** Debugging information hierarchy — precise symptom, eliminated hypotheses, relevant code path, version specifics.

**Screen 5:** Extended Thinking for technical problems — when to use it, what it changes about the reasoning process.

**Screen 6:** The expert framing principle — junior vs senior framing of the same technical question.

**Screen 7:** *"Claude engages at the level of the question it receives."* Pause. *"Frame at expert level."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Upgrade a Past Request:** Find a recent technical question you asked Claude that produced mediocre output. Rewrite it using the three-component expert code review format or the architecture question structure. Compare outputs.

**Part 2 — Name Your Specific Uncertainties:** Take a technical problem you're currently working on. Before asking Claude anything, write down specifically what you're uncertain about. Does the act of naming them clarify the problem?

**Part 3 — Ask for Failure Modes:** For any architectural decision you're currently considering, ask Claude: "If I choose [option], what are the failure modes to design for and what assumptions does this approach bet on?" How does the output compare to asking "Is [option] a good choice?"

**Part 4 — Extended Thinking on a Hard Problem:** Find a technical problem you've been stuck on. Enable Extended Thinking and frame the problem fully with all relevant context. Does the output quality differ from a standard request?

**Part 5 — The Decision Moment:** After this lesson, what single change to how you frame technical questions would most improve your Claude outputs? Name it specifically — that's the habit this lesson is building.

---

## ✅ Quiz

**Question 1:** What is the primary reason expert developers get better technical output from Claude than beginners, given the same underlying capability?

- A) Expert developers have access to premium Claude features unavailable to beginners
- B) Expert developers provide richer input — the role of the code, specific uncertainties, relevant constraints, and eliminated hypotheses — that matches how expert engineers actually think about problems, so Claude can engage at that level ✅
- C) Expert developers ask shorter questions — brevity forces Claude to produce more focused output
- D) Expert developers use different Claude models — model selection is what drives the quality gap

**Question 2:** What does naming specific code review uncertainties accomplish beyond focusing Claude's attention?

- A) It unlocks a specialized code review mode in Claude that isn't accessible without uncertainty statements
- B) It signals to Claude that you already understand the basics, producing output calibrated to your level rather than explaining things you already know — and it focuses the review on questions that actually matter ✅
- C) It reduces Claude's response length — uncertainty naming is a technique for getting more concise code reviews
- D) It enables Claude to run the code internally — named uncertainties give Claude permission to execute the code for testing

**Question 3:** Why ask for failure modes and assumptions rather than just recommendations in architecture discussions?

- A) Failure modes are required by regulatory frameworks for software architecture documentation
- B) A recommendation without failure modes is theoretical; failure modes reveal what the recommendation is betting on, what it makes harder to change, and what to design for — producing something actually usable for the decision rather than just an argument for one option ✅
- C) Asking for failure modes is a technique to get longer responses — Claude naturally produces more output when asked about problems
- D) Failure modes reveal Claude's confidence level — the number of failure modes mentioned correlates inversely with Claude's certainty about the recommendation

**Question 4:** What specific information in a debugging request often contains the root cause itself?

- A) The code's file name and location — the naming convention often reveals misuse patterns
- B) The precise symptom — "returns None instead of a user object on the second call in a session but not the first" contains the discriminating information (second call not first) that often points directly to the root cause ✅
- C) The error message text — even when partially obscured, error messages contain the root cause
- D) The timestamp of when the bug first appeared — timing often correlates with deployments or configuration changes that caused it

**Question 5:** When is Extended Thinking most valuable for technical work?

- A) For all technical questions — Extended Thinking always produces better technical output than standard mode
- B) For problems that require holding many constraints simultaneously and reasoning about their interactions — problems you've been stuck on for hours, algorithm design with non-obvious solutions, architecture with complex trade-offs, debugging where obvious causes are eliminated ✅
- C) For short technical questions — Extended Thinking compensates for the lack of context in brief requests
- D) For documentation tasks — Extended Thinking produces better structured documentation than standard mode

**Question 6:** What is the "expert framing principle" and what does it change?

- A) Expert framing uses technical jargon — using domain-specific terminology produces better technical output than plain language
- B) Frame the problem the way an expert would frame it to a senior colleague — include the context, specific uncertainties, constraints and forces, what's been ruled out; Claude engages at the level of the question it receives, so expert framing produces expert-level engagement ✅
- C) Expert framing means being brief — experts communicate concisely, and brevity signals expertise to Claude
- D) Expert framing requires code samples — providing code is what distinguishes expert from non-expert technical requests

**Question 7:** What is the core mindset this lesson teaches about technical work with Claude?

- A) Claude's technical knowledge is limited to common frameworks — deep expertise requires human experts even when Claude is involved
- B) Claude's technical depth surfaces when given the context expert engineers bring to expert conversations — the role of the code, specific uncertainties, constraints, failure modes; providing that context is itself a technical skill that produces insight even before Claude responds ✅
- C) Technical questions should be broken into the smallest possible units — atomic questions produce better technical output than comprehensive ones
- D) Claude should be used as a final check rather than a thinking partner — using Claude early in the technical process produces dependency rather than insight

---

## 🔑 Key Takeaways

- The quality gap in technical output comes from input specificity, not Claude's capability — expert inputs produce expert outputs
- Expert code review provides: the code's role (determines scrutiny level), specific uncertainties (focuses the review, signals your expertise level), and what "good" means in your context
- Expert architecture discussions: state non-negotiable constraints, name the forces pulling in different directions, ask for failure modes and assumptions (not just recommendations)
- Expert debugging provides: the precise symptom (often contains the root cause), what's been eliminated (focuses remaining hypotheses), the relevant code path (not the whole codebase), version specifics when relevant
- Extended Thinking for hard technical problems — hours-stuck problems, complex trade-offs, non-obvious algorithm design
- The expert framing principle: frame technical questions the way a senior engineer would frame them to a senior colleague — Claude engages at the level of the question received
- Framing questions well is itself a technical skill — the discipline of naming what you know, don't know, and what counts as a good answer often produces insight before Claude responds

---

## ➡️ Next Lesson

**Lesson 65 — Prompt Chaining and Sequential Workflows — Multi-Step Pipelines Without Code**

*"Deep technical work covered. Lesson 65 steps back to the workflow level: how to build multi-step prompt pipelines where Claude's output from one step becomes the structured input to the next — without writing any code. The technique that turns Claude from a response generator into a process engine."*
