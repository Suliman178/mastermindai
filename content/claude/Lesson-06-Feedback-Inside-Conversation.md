# MastermindAI — Claude Course
## Module 1 — Lesson 6
### "Giving Claude Feedback Inside a Conversation — Steering, Correcting, Redirecting"

---

## 🎯 Goal
The student finishes this lesson able to distinguish between three DIFFERENT KINDS of feedback — about the CONTENT (what was said), the APPROACH (how it was tackled), and the DIRECTION (where things should go from here) — and understands why mixing these up is a common source of frustrating back-and-forth. This goes deeper than Lesson 3's general iteration principles: Lesson 3 established THAT refining beats restarting; this lesson is about WHAT KIND of refinement a given piece of feedback actually represents, so it lands precisely.

---

## 📖 Lesson Text

---

**Lesson 3 established a mindset: treat responses as drafts, iterate rather than restart. This lesson goes one level deeper — into a common source of friction even when someone IS iterating: the feedback given doesn't clearly indicate WHAT KIND of change is wanted, leading to a response that addresses the WRONG LAYER of the issue.**

**Example: someone says "this isn't quite right" about a response. Claude might interpret this as "the CONTENT is wrong" (facts, specifics) when the person actually meant "the APPROACH is wrong" (the whole angle should be different) — or vice versa. The feedback was true, but ambiguous about WHICH LAYER it applied to.**

---

**Part 1 — Content Feedback: "This Specific Thing Is Wrong/Should Change"**

**CONTENT feedback is about specific FACTS, DETAILS, WORDING, or CHOICES within an otherwise-acceptable response. The overall approach is fine — something within it needs to change.**

**How to give this feedback clearly:**

*Be SPECIFIC about WHAT, within the response, needs to change: "The third paragraph says [X] — that's not accurate, it should be [Y]." or "Everything here is good except the example in section 2 — can you replace it with something more [specific quality]?" Content feedback works best when it POINTS TO something specific, not when it's a general "this part feels off" — connecting to Lesson 1's point about specificity mattering more than length.*

---

**Part 2 — Approach Feedback: "The WAY This Was Tackled Should Be Different"**

**APPROACH feedback is about the METHOD, STRUCTURE, or ANGLE — even if individual pieces of content within it might be fine. The issue isn't any specific fact or sentence — it's the overall SHAPE of how the task was approached.**

**How to give this feedback clearly:**

*Name the SHAPE-LEVEL issue directly: "This is structured as [X], but I think it should be approached as [Y] instead" — or "This treats [topic] as primarily about [A], but I think [B] is actually the more important angle here." This is DIFFERENT from content feedback — you're not pointing to a specific sentence, you're describing a different SHAPE the whole thing should take. Trying to fix approach-level issues through many small content-level edits ("change this... and this... and also this...") often takes longer than just naming the approach issue directly.*

---

**Part 3 — Direction Feedback: "Here's Where This Should Go NEXT"**

**DIRECTION feedback isn't about the CURRENT response at all — it's about what should happen NEXT in the conversation. This is forward-looking: "this is fine as is — now let's do [the next thing]" or "based on this, I actually want to explore [a related but different question]."**

**How to give this feedback clearly:**

*Be explicit that you're moving FORWARD, not correcting backward: "This works — now, building on it, [next thing]." Without this signal, Claude might (reasonably) treat a new request as feedback ON the previous response, when it's actually a NEW direction that happens to build on it. A short framing like "okay, separate question/next step:" can disambiguate this quickly.*

---

**Part 4 — Why Mixing These Up Causes Frustration**

**A common pattern: giving feedback that's actually about APPROACH (Part 2), but phrasing it like CONTENT feedback (Part 1) — e.g., "can you also mention [X]" repeatedly, when what's actually needed is a different overall angle. Claude tries to ADD each requested thing to the EXISTING approach — resulting in something that gets progressively more cluttered, because the underlying issue (wrong approach) was never addressed; instead, content was being added to a structure that didn't fit.**

**How to use Claude — recognizing this pattern:**

*If you notice yourself giving MULTIPLE rounds of "also add..." / "also mention..." feedback, and the result keeps feeling like it's not quite working — pause and ask: "Is the issue actually that something's MISSING (content), or is it that the whole APPROACH should be different, and adding pieces to it won't fix that?" If it's the latter — naming the approach issue directly (Part 2) is likely to be faster than another round of additions.*

---

**Part 5 — Combining Feedback Types Clearly When Multiple Apply**

**Sometimes feedback genuinely spans MULTIPLE layers — e.g., "the overall approach is right, but this one section has an error, AND once that's fixed, I want to move on to [next thing]." This is fine — but being clear about WHICH PARTS of your feedback are which layer helps Claude address each appropriately.**

**How to use Claude:**

*When feedback spans layers — consider SEPARATING them explicitly: "Two things: first, [content-level fix] — and separately, once that's done, [direction for what's next]." This isn't about being overly formal — it's about making sure a content-level fix doesn't get conflated with a direction-level "what's next," which could otherwise get lost or merged confusingly.*

---

**The mindset that makes this lesson genuinely valuable — for everyone:**

**Lesson 3 established WHY iterating beats restarting. This lesson is about WHAT KIND of iteration a given piece of feedback represents — content (a specific thing), approach (the overall shape), or direction (what's next) — and being CLEAR about which one you mean.**

**For beginners — this explains a frustration many people experience without naming it: "I keep asking for changes and it's still not right" is OFTEN a mismatch between the LAYER of feedback given and the LAYER of the actual problem. For professionals working on substantial documents/projects — Part 4's pattern (repeatedly adding pieces to a structure that doesn't fit) is genuinely common, and recognizing it early saves significant time. And for everyone — Part 3's direction-signaling is a small habit that prevents a surprisingly common confusion: Claude treating a new idea as a correction to the previous one, simply because the conversation didn't signal otherwise.**

---

## 🎙️ Audio Script

*"Lesson 3 established a mindset: treat responses as drafts, iterate rather than restart. This lesson goes deeper — into a common source of friction even when iterating: feedback that doesn't clearly indicate WHAT KIND of change is wanted, leading to a response that addresses the wrong layer.*

*Part 1 — content feedback, 'this specific thing is wrong or should change.' About specific facts, details, wording, or choices within an otherwise-acceptable response. Point to something specific — 'the third paragraph says X, it should be Y' — not a general 'this part feels off.'*

*Part 2 — approach feedback, 'the WAY this was tackled should be different.' About the method, structure, or angle — even if individual pieces are fine. Name the shape-level issue directly: 'this treats the topic as primarily about A, but B is actually the more important angle.' Trying to fix approach-level issues through many small edits often takes longer than naming the approach issue directly.*

*Part 3 — direction feedback, 'here's where this should go NEXT.' Not about the current response at all — about what happens next. Be explicit that you're moving forward, not correcting backward — 'this works, now building on it, [next thing]' — otherwise Claude might treat a new idea as feedback on the previous response.*

*Part 4 — why mixing these up causes frustration. A common pattern: approach-level feedback phrased as content feedback — repeated 'also add X' when the real issue is the overall angle. Claude tries to ADD each thing to the EXISTING approach, getting progressively more cluttered, because the underlying approach issue was never addressed. If you notice multiple rounds of 'also add' not quite working — ask if the issue is actually approach-level.*

*Part 5 — combining feedback types clearly when multiple apply. Sometimes feedback spans layers — separating them explicitly ('two things: first this fix, and separately, here's what's next') keeps a content-level fix from getting conflated with a direction-level next step.*

*This lesson is about WHAT KIND of iteration a given piece of feedback represents. 'I keep asking for changes and it's still not right' is often a mismatch between the layer of feedback given and the layer of the actual problem. Recognizing this — especially Part 4's pattern — saves significant time, and Part 3's direction-signaling prevents a surprisingly common confusion."*

---

## 🖥️ Visual Guide

**Screen 1:** Three labeled layers shown stacked — CONTENT (a specific sentence/fact), APPROACH (the overall shape/structure), DIRECTION (what's next) — with feedback shown landing on the WRONG layer, causing a mismatched response.

---

**Screen 2:** A response shown with one paragraph highlighted and a specific correction — "this says X, should be Y" — illustrating Part 1's precise content feedback.

---

**Screen 3:** A response's overall STRUCTURE shown being reshaped entirely — versus the same structure with small pieces added one by one — illustrating Part 2's approach-level vs. content-level distinction.

---

**Screen 4:** A conversation shown with a new message — ambiguous whether it's "fixing the previous response" or "a new direction" — with a small explicit framing ("separate question:") resolving the ambiguity, illustrating Part 3.

---

**Screen 5:** Multiple rounds of "also add X" shown accumulating onto a structure — getting more cluttered each round — with an arrow showing a single approach-level correction replacing all those rounds, illustrating Part 4.

---

**Screen 6:** Feedback shown split into two clearly labeled parts — "first: [content fix]" and "separately: [direction]" — illustrating Part 5.

---

**Screen 7:** Final screen: *"'I keep asking for changes and it's still not right.'"* Pause. *"Often a mismatch between the layer of feedback and the layer of the problem."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** Next time you give feedback on a response — before sending it, identify: is this CONTENT (a specific thing), APPROACH (the overall shape), or DIRECTION (what's next)?

**Part 2:** If you're tempted to give "also add..." feedback multiple times — pause and ask whether the real issue is approach-level (Part 4).

**Part 3:** When introducing a new idea that builds on a previous response — explicitly signal "separate question" or "next step" (Part 3), and notice if this changes how Claude responds.

**Part 4:** Think of a past frustrating back-and-forth — in hindsight, was there a layer-mismatch (Part 4's pattern)?

**Part 5:** If you have feedback spanning multiple layers — try explicitly separating them ("first... separately...") and compare to combining them into one message.

---

## ✅ Quiz

**Question 1:**
How does this lesson's focus differ from Lesson 3's, given that both address "feedback" and "iteration"?

- A) Lesson 3 and this lesson are described as covering identical content, making this lesson redundant
- B) Lesson 3 established THAT iterating/refining beats restarting from scratch (the mindset); this lesson goes deeper into WHAT KIND of refinement a given piece of feedback represents — content, approach, or direction — addressing a common source of friction even when someone IS following Lesson 3's iteration mindset: feedback that doesn't clearly indicate which LAYER it applies to, leading to a response addressing the wrong layer ✅
- C) Lesson 3 only applies to creative writing, while this lesson only applies to technical tasks
- D) This lesson argues Lesson 3's approach was incorrect and should be replaced entirely

---

**Question 2:**
What is "CONTENT feedback," and why does the lesson say it "works best when it POINTS TO something specific"?

- A) Content feedback refers to feedback about the overall topic of a conversation, unrelated to any specific response
- B) Content feedback is about specific FACTS, DETAILS, WORDING, or CHOICES within an otherwise-acceptable response — the overall approach is fine, something within it needs to change; pointing to something specific ("the third paragraph says X, should be Y") gives Claude a precise location and correction, versus a general "this part feels off," which doesn't indicate WHERE or WHAT should change — connecting to Lesson 1's point about specificity ✅
- C) Content feedback is described as never useful, with the lesson recommending only approach-level feedback
- D) "Points to something specific" means content feedback must always include a direct quote of at least 20 words

---

**Question 3:**
How does "APPROACH feedback" differ from "CONTENT feedback," using the lesson's example of treating a topic "as primarily about A" versus "B is actually the more important angle"?

- A) Approach feedback and content feedback are described as identical, with the example illustrating no actual difference
- B) Content feedback addresses specific facts/wording WITHIN an approach that's otherwise fine; approach feedback addresses the overall METHOD, STRUCTURE, or ANGLE — even if individual pieces of content within it are fine; the example ("this treats the topic as primarily about A, but B is the more important angle") isn't pointing to a specific sentence to fix — it's describing a different overall SHAPE the response should take, which is a different KIND of feedback than "this sentence should say something else" ✅
- C) Approach feedback only applies to feedback longer than 50 words; shorter feedback is automatically content feedback
- D) The lesson argues approach feedback should never be given, since it might be perceived as too critical

---

**Question 4:**
Why does Part 3 emphasize being "explicit that you're moving FORWARD, not correcting backward" for direction feedback — what could happen WITHOUT this signal?

- A) Without this signal, Claude is described as becoming unable to respond at all
- B) Direction feedback is about what should happen NEXT, not about the current response; without an explicit signal that a new message is a forward-looking next step (rather than feedback on the previous response), Claude might reasonably interpret a new idea as a CORRECTION to the previous response — since conversations often DO involve corrections, and the message itself doesn't inherently indicate which type it is; a short framing like "separate question:" or "next step:" disambiguates this ✅
- C) This emphasis only applies to conversations about creative writing; other topics are described as never experiencing this ambiguity
- D) Part 3 argues that direction feedback should never be given in the same conversation as content or approach feedback, requiring a new conversation each time

---

**Question 5:**
Describe the pattern Part 4 identifies — "approach-level feedback phrased as content feedback" — and explain why "Claude tries to ADD each requested thing to the EXISTING approach" results in something "progressively more cluttered."

- A) This pattern is described as always producing BETTER results over time, contradicting "progressively more cluttered"
- B) When the actual issue is the overall APPROACH (the structure/angle is wrong), but feedback is given as a series of "also add X" / "also mention Y" requests (content-level phrasing), Claude reasonably tries to incorporate each addition into the EXISTING structure — but if that structure is the underlying problem, each addition is being fit into a shape that doesn't suit it, resulting in something that accumulates pieces without resolving the structural mismatch, becoming progressively more cluttered rather than converging on something that works ✅
- C) "Progressively more cluttered" refers only to the LENGTH of responses, unrelated to structural issues
- D) Part 4 argues this pattern never actually occurs, and is presented as a hypothetical with no practical relevance

---

**Question 6:**
What does Part 4 recommend as an alternative to "another round of additions" when this pattern is recognized?

- A) The alternative is to abandon the conversation entirely and start a completely new one, contradicting Lesson 3's iteration principles
- B) Pausing to ask: "Is the issue actually that something's MISSING (content), or is it that the whole APPROACH should be different, and adding pieces to it won't fix that?" — if it's the latter, naming the approach-level issue directly (Part 2's framing: "this treats X as primarily about A, but B is the more important angle") is likely faster than continuing with "also add..." requests that don't address the underlying structural mismatch ✅
- C) The alternative is to give up on the task entirely, since approach-level issues are described as unfixable
- D) Part 4 recommends ALWAYS using approach-level feedback, even when the issue is genuinely just a missing piece of content

---

**Question 7:**
How does Part 5's recommendation to "SEPARATE" feedback types when "multiple apply" relate to the lesson's overall framework (Parts 1-4)?

- A) Part 5 contradicts Parts 1-4 by arguing that feedback types should never be distinguished, only combined
- B) Parts 1-3 established three distinct layers (content, approach, direction); Part 4 showed what goes wrong when layers get conflated (approach issues phrased as content feedback); Part 5 addresses situations where feedback GENUINELY spans multiple layers (e.g., a content fix AND a direction for what's next) — recommending explicit separation ("first... separately...") so that each part of the feedback is recognizable as its OWN layer, preventing the kind of conflation Part 4 described, even when multiple layers are legitimately part of the same message ✅
- C) "Separate" means each layer must be discussed in a completely different conversation, with no exceptions
- D) Part 5 argues that combining feedback types is always BETTER than separating them, contradicting Parts 1-4's distinctions

---

## 🔑 Key Takeaways
- Feedback can apply to three different layers: CONTENT (a specific fact/detail/wording), APPROACH (the overall method/structure/angle), or DIRECTION (what should happen next)
- Content feedback works best when it points to something specific — a location and a correction — not a general "this feels off"
- Approach feedback names the overall SHAPE that should be different, even if individual content pieces are fine — distinct from pointing to specific sentences
- Direction feedback is forward-looking and benefits from explicit signaling ("separate question," "next step") to avoid being mistaken for a correction to the previous response
- A common frustrating pattern: approach-level issues phrased as repeated "also add X" content feedback, which Claude tries to fit into an existing structure that's the actual problem, producing progressively cluttered results
- Recognizing this pattern and naming the approach-level issue directly is often faster than continued rounds of additions
- When feedback genuinely spans multiple layers, explicitly separating them ("first... separately...") prevents conflation between, e.g., a content fix and a direction for what's next

---

## ➡️ Next Lesson
**Lesson 7 — Module 1, Lesson 7: When and How to Push Back on Claude — Using Claude's Willingness to Be Challenged**

*"You've now built precise feedback skills across content, approach, and direction. In Lesson 7 — Module 1's final lesson — we turn this around: what happens when YOU disagree with Claude, or think Claude has gotten something wrong? Connecting to Lesson 1's honesty about Claude's own uncertainty and willingness to be challenged — this lesson covers how to push back productively, what happens when you do, and an honest point: sometimes Claude reconsiders and you were right, sometimes Claude holds its position and explains why, and BOTH outcomes can be useful — the goal isn't 'winning,' it's getting to a better-examined answer."*
