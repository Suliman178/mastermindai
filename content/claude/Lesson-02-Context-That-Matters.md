# MastermindAI — Claude Course
## Module 1 — Lesson 2
### "Giving Claude Context That Actually Matters — Setup, Background, and Framing"

---

## 🎯 Goal
The student finishes this lesson understanding what KIND of context genuinely improves Claude's responses — versus context that feels relevant but doesn't actually help — and develops a practical habit of providing the RIGHT context efficiently, without over-explaining. This lesson directly builds on Lesson 1: Claude's tendency toward nuance and honesty only produces genuinely useful results when Claude has enough to work with — and "enough" is often less about VOLUME of information and more about the RIGHT KIND.

---

## 📖 Lesson Text

---

**A common experience: asking Claude a question, getting a competent but somewhat GENERIC answer — not wrong, just not quite FOR you, your situation, your goal. The instinct is often to blame the AI ("it doesn't really understand my situation") — but more often, the issue is that Claude wasn't GIVEN the situation. It answered the question that was literally asked, which is often a narrower question than the one that's actually relevant.**

**This lesson is about closing that gap — not by writing MORE, but by writing the RIGHT THINGS.**

---

**Part 1 — The Difference Between "What I'm Asking" and "What I'm Trying to Achieve"**

**A specific, common pattern: someone has a GOAL (e.g., "I want to convince my manager to approve this project") but asks a narrower QUESTION (e.g., "write an email about this project"). Claude can only respond to what's actually communicated — and "write an email about this project" and "help me convince my manager" are different requests, even if they're related.**

**How to use Claude:**

*Before asking a narrow question, pause and ask yourself: "What am I actually trying to ACHIEVE here — not just what am I asking for, but WHY?" Then include that in your message: "I need to write an email about this project — but what I'm actually trying to do is get my manager to approve it, and I think the main hesitation might be about budget. Can you help me write this with THAT goal in mind?"*

**Why this matters:** **the GOAL often changes what a good response actually looks like — an email "about a project" could be informational, persuasive, defensive, or several other things, and these would be written differently. Without the goal, Claude has to GUESS which one you want — and often defaults to the most generic/neutral version, which is rarely the most useful one.**

---

**Part 2 — Background That Changes the Answer vs. Background That Doesn't**

**Not all context is equally useful. Some background information genuinely CHANGES what a good response looks like; other information, while true and relevant to YOU, doesn't actually change Claude's response — and including it can sometimes BURY the information that matters.**

**A useful test: "If I removed this piece of information, would Claude's response likely be different?" If yes — include it. If the honest answer is "probably not" — it might not be necessary, even if it feels important to you personally.**

**How to use Claude:**

*For a request you're making — think through: what's the SMALLEST set of background facts that, if Claude didn't know them, would lead to a meaningfully different (and less useful) response? Lead with THOSE. [Example: "I'm writing this for a technical audience who already knows the basics" changes the response significantly. "I've been thinking about this for three days" usually doesn't — even though it might feel important to mention.]*

---

**Part 3 — Constraints: What's NOT Allowed, Not Just What's Wanted**

**A specific category of context that's often left out: CONSTRAINTS — things that are OFF THE TABLE, even if they'd otherwise be reasonable suggestions. Without constraints, Claude might suggest something that's technically a good idea but isn't actually usable for the specific situation — wasting a round of back-and-forth.**

**How to use Claude:**

*Think through: are there OBVIOUS-SEEMING options that are actually NOT available to you — a tool you can't use, an approach that's been tried and rejected, a timeline that's fixed regardless of what would be "ideal"? State these UPFRONT: "Before suggesting approaches — [budget/tool/timeline constraint] is fixed, so solutions need to work within that." This prevents Claude from spending effort on options that sound reasonable in the abstract but don't fit your actual situation.*

---

**Part 4 — Audience and Format: Who Is This FOR, and How Will It Be Used?**

**Connecting to Lesson 1's Part 3 (thoroughness is controllable) — but specifically about the OUTPUT's eventual use: a response that will be read by an EXPERT, a response that will be COPIED INTO another document, a response that needs to fit a SPECIFIC FORMAT (a particular template, a character limit, a specific tone for a specific platform) — these all change what "good" looks like, and Claude generally can't infer this without being told.**

**How to use Claude:**

*Include, where relevant: who will actually SEE/USE this output (their background/expertise level), what FORMAT it needs to end up in (an email, a slide, a specific document template, a specific length), and any TONE considerations specific to where this is going. ["This is for our internal wiki, so it can be more technical/abbreviated than something client-facing" — this single sentence can change vocabulary, structure, and assumptions throughout the response.]*

---

**Part 5 — The "Right-Sized" Context: Avoiding Both Under- and Over-Sharing**

**Connecting back to Part 2: there's a balance. UNDER-CONTEXT leads to generic responses (Part 1's problem). OVER-CONTEXT — pasting in everything potentially relevant "just in case" — can actually make responses WORSE, because Claude has to figure out what's actually important among a lot of material, and might weight something heavily that you didn't intend to be central.**

**How to use Claude:**

*A practical structure that works well for many requests: (1) what you're trying to ACHIEVE (Part 1), (2) the few pieces of background that would change the response (Part 2), (3) any hard constraints (Part 3), (4) audience/format (Part 4) — in roughly that order, briefly. If you're not sure whether something matters — you can ALSO just ASK: "Here's my situation [brief description] — is there anything else that would help you give a better answer, or is this enough to go on?" Claude can tell you if it needs more, which is often faster than guessing what to include.*

---

**The mindset that makes this lesson genuinely valuable — for everyone:**

**This lesson applies to EVERY kind of task — writing, coding, analysis, planning, creative work, decisions. The pattern is the same: a generic-feeling response is often a SYMPTOM of missing context, not a limitation of the tool. And the fix isn't "write more" — it's "write the RIGHT THINGS": the goal behind the request (Part 1), the background that actually changes the answer (Part 2), the constraints that rule things out (Part 3), and who/how the output will be used (Part 4) — combined into a right-sized message (Part 5), or simply asked about directly when uncertain.**

**For beginners, this might be the single highest-leverage skill in this entire course — more impactful than any specific feature. For professionals and advanced users, this becomes second nature quickly, but it's worth making EXPLICIT once: the quality gap between "asking a question" and "describing a situation with a goal" is often larger than the gap between different AI tools, or even different MODELS of the same tool.**

---

## 🎙️ Audio Script

*"A common experience: asking Claude a question, getting a competent but somewhat generic answer — not wrong, just not quite FOR you. The instinct is to blame the AI — but more often, Claude wasn't given the situation. It answered the question that was literally asked, which is often narrower than what's actually relevant.*

*Part 1 — the difference between what you're asking and what you're trying to achieve. 'Write an email about this project' and 'help me convince my manager to approve this project' are different requests, even if related. Without the goal, Claude has to guess — and often defaults to the most generic version.*

*Part 2 — background that changes the answer versus background that doesn't. A useful test: if I removed this piece of information, would the response likely be different? If yes, include it. If probably not — even if it feels important personally — it might not be necessary, and including it can bury what does matter.*

*Part 3 — constraints, what's NOT allowed, not just what's wanted. Stating upfront what's off the table — a fixed budget, timeline, or tool — prevents Claude from suggesting reasonable-sounding options that don't actually fit your situation, saving a round of back-and-forth.*

*Part 4 — audience and format, who is this for, and how will it be used? Who will see or use this output, what format it needs to end up in, any tone considerations for where it's going — these change what 'good' looks like, and Claude generally can't infer this without being told.*

*Part 5 — right-sized context, avoiding both under- and over-sharing. Under-context leads to generic responses. Over-context — pasting everything 'just in case' — can make things worse, since Claude has to figure out what's actually important. A practical structure: goal, key background, constraints, audience/format — briefly. Or just ask: here's my situation, is there anything else that would help, or is this enough?*

*This applies to every kind of task. A generic-feeling response is often a symptom of missing context, not a limitation of the tool. For beginners, this might be the single highest-leverage skill in this course. For everyone — the quality gap between asking a question and describing a situation with a goal is often larger than the gap between different AI tools entirely."*

---

## 🖥️ Visual Guide

**Screen 1:** "Write an email about this project" shown leading to a generic email — versus "help me convince my manager to approve this, the main hesitation is budget" leading to a persuasive, targeted email — illustrating Part 1.

---

**Screen 2:** A pile of background facts shown — with a filter applied: "would removing this change the response?" — only the facts that pass the filter are kept, illustrating Part 2's test.

---

**Screen 3:** A list of "reasonable-sounding options" shown — with some crossed out because they violate a stated CONSTRAINT (fixed budget/timeline/tool) — illustrating Part 3's upfront filtering.

---

**Screen 4:** The SAME content shown reshaped for two different audiences — "internal wiki, technical" versus "client-facing, polished" — illustrating Part 4's audience/format impact.

---

**Screen 5:** A scale shown balancing "too little context" (generic response) against "too much context" (buried priorities) — with "right-sized" in the middle, plus an "or just ask" branch.

---

**Screen 6:** Final screen: *"A generic response is often a symptom of missing context."* Pause. *"Not a limitation of the tool."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** Take something you'd normally ask Claude narrowly — add ONE sentence about what you're actually trying to ACHIEVE, and compare the responses.

**Part 2:** For a request — apply the "would removing this change the response?" test to 2-3 pieces of background you were considering including.

**Part 3:** Think of a request where an "obvious" option is actually off the table for you — state that constraint upfront and see how the suggestions change.

**Part 4:** For something you're writing — specify WHO will see it and in WHAT FORMAT, and notice the difference.

**Part 5:** Try the "here's my situation — is this enough, or is there something else that would help?" approach on a request where you're unsure what to include.

---

## ✅ Quiz

**Question 1:**
What is the difference Part 1 draws between "what I'm asking" and "what I'm trying to achieve," and why does this distinction matter?

- A) "What I'm asking" and "what I'm trying to achieve" are described as always identical, making this distinction unnecessary
- B) Someone might have a GOAL (e.g., getting a manager to approve a project) but ask a narrower QUESTION (e.g., "write an email about this project") — these are different requests, even if related; Claude can only respond to what's communicated, and without the goal, it has to GUESS which type of response is wanted, often defaulting to the most generic/neutral version, which is rarely the most useful ✅
- C) This distinction only applies to requests related to workplace communication, not to other types of requests
- D) Part 1 argues that stating a goal makes Claude LESS likely to help with the literal request, contradicting the lesson's actual recommendation

---

**Question 2:**
What "useful test" does Part 2 propose for deciding what background information to include, and why does it specifically address information that "feels important to you personally"?

- A) The test is "is this information embarrassing to share?" — with embarrassing information always excluded
- B) The test is: "If I removed this piece of information, would Claude's response likely be different?" — some information, while true and personally relevant, doesn't actually change what a good response looks like (e.g., "I've been thinking about this for three days"); the test helps distinguish information that CHANGES the response (worth including) from information that merely feels personally significant but wouldn't alter Claude's approach (potentially omittable, since including it could bury what does matter) ✅
- C) This test means all personal information should always be excluded from requests to Claude, regardless of relevance
- D) Part 2 argues that the test should be applied only to numerical information, not to qualitative descriptions

---

**Question 3:**
How does Part 3's "constraints" differ from Part 1's "goal," and why might omitting constraints "waste a round of back-and-forth"?

- A) Constraints and goals are described as identical concepts, making Part 3 redundant with Part 1
- B) A goal describes what's WANTED; constraints describe what's NOT AVAILABLE, even if it would otherwise be a reasonable suggestion (a tool that can't be used, an approach already tried and rejected, a fixed timeline); without stating constraints upfront, Claude might suggest something that's technically sound in the abstract but doesn't fit the actual situation — requiring a follow-up message to explain why that suggestion doesn't work, which stating the constraint upfront would have avoided ✅
- C) This question's premise is incorrect; Part 3 argues constraints should never be mentioned, as they limit Claude's creativity
- D) Constraints only apply to budget-related limitations; timeline and tool-related limitations are described as irrelevant

---

**Question 4:**
Why does Part 4 argue that "Claude generally can't infer" who the output is for or how it will be used, "without being told"?

- A) Claude is described as having access to the user's full professional history, making this information unnecessary to state
- B) Information like who will SEE/USE an output (their expertise level), what FORMAT it needs (email, slide, specific template/length), and TONE considerations for where it's going CHANGES what "good" looks like — but this information exists in the requester's context (their workplace, their audience, their plans for the content), not in the request itself unless explicitly stated; a single sentence like "this is for our internal wiki, so it can be more technical" can change vocabulary, structure, and assumptions throughout a response ✅
- C) Part 4 argues that format/audience information is irrelevant to Claude's output, contradicting the lesson's broader point about context
- D) This consideration only applies to written documents; spoken/audio content is described as exempt from audience/format considerations

---

**Question 5:**
How does Part 5 describe the RISK of "OVER-CONTEXT," and how does this differ from simply "providing more information"?

- A) Over-context is described as technically impossible, since Claude can process unlimited information without any downside
- B) Pasting in everything potentially relevant "just in case" can make responses WORSE, because Claude has to figure out what's actually important among a lot of material — and might weight something heavily that wasn't intended to be central; this differs from "providing more information" in that the ADDITIONAL information isn't free — it requires Claude to do extra work distinguishing signal from noise, and a wrong guess about what's central could derail the response ✅
- C) Part 5 argues that over-context is always preferable to under-context, with no downside ever described
- D) "Over-context" only applies to numerical data; textual background information is described as never excessive

---

**Question 6:**
What is the "practical structure" Part 5 proposes for right-sized context, and what alternative does it offer for situations where someone is "not sure whether something matters"?

- A) The structure requires a minimum of 10 paragraphs for every request, regardless of complexity
- B) The proposed structure is: (1) what you're trying to ACHIEVE (Part 1), (2) background that would change the response (Part 2), (3) hard constraints (Part 3), (4) audience/format (Part 4) — briefly, in roughly that order; for situations where someone is unsure what to include, the alternative is to directly ASK Claude: "here's my situation, is there anything else that would help, or is this enough?" — since Claude can indicate if it needs more, which is often faster than guessing ✅
- C) The structure mandates that constraints (Part 3) must always be mentioned BEFORE the goal (Part 1), with no exceptions
- D) The "alternative" described is to never provide any context at all, contradicting the rest of the lesson

---

**Question 7:**
Why does the lesson describe this lesson's content as possibly "the single highest-leverage skill in this entire course" for beginners, while also being relevant to "professionals and advanced users"?

- A) The lesson argues this skill is ONLY relevant to beginners, and professionals/advanced users should skip this lesson entirely
- B) The quality gap between "asking a question" and "describing a situation with a goal" is often larger than the gap between different AI tools or models — for beginners, who might not yet have developed this habit, making it explicit could be the single most impactful change to how they get results; for professionals/advanced users, this might already be somewhat intuitive, but making it EXPLICIT helps it become a deliberate, consistent practice rather than something applied inconsistently ✅
- C) "Highest-leverage" refers only to time saved typing, not to the quality of responses received
- D) This lesson argues that advanced users never need to think about context, since Claude adapts automatically regardless of what's provided

---

## 🔑 Key Takeaways
- A generic-feeling response is often a symptom of missing context (the goal behind a request), not a limitation of Claude itself
- Stating the GOAL behind a request — not just the narrow question — changes what kind of response is actually useful
- A useful test for background information: "if I removed this, would the response likely be different?" — information that passes this test is worth including; information that doesn't might be omittable, even if it feels personally significant
- Stating CONSTRAINTS upfront (what's off the table, even if reasonable in the abstract) prevents wasted back-and-forth on suggestions that don't fit the actual situation
- Audience and format information (who will see/use this, what format it needs, tone considerations) changes what "good" looks like, and generally can't be inferred without being told
- Both under-context (generic responses) and over-context (buried priorities, Claude guessing what's central) can reduce response quality — a right-sized structure (goal, key background, constraints, audience/format) works for most requests
- When unsure what to include, directly asking Claude "is this enough, or is there something else that would help?" is often faster than guessing

---

## ➡️ Next Lesson
**Lesson 3 — Module 1, Lesson 3: Iterative Dialogue — Refining Through Conversation, Not One-Shot Prompts**

*"You've now built the foundation for giving Claude the right context upfront. In Lesson 3 — we cover what happens AFTER that first message: most valuable work with Claude isn't a single perfect prompt producing a perfect output — it's a CONVERSATION, where each response becomes the starting point for refinement. This lesson covers how to iterate effectively — building on what Claude gives you, redirecting efficiently when something's off, and avoiding the common trap of starting over from scratch when a small adjustment would do."*
